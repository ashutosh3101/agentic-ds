// Compares the components in code with their Elyx designs, in light and dark.
// Run `npm run check:design`, or `npm run check:design -- button` for one component.
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const root = path.resolve(import.meta.dirname, '../..')
const controls = path.join(root, 'Design work/Agentic DS/controls')
const only = process.argv.slice(2)

function elyx(...args) {
  try {
    return JSON.parse(execFileSync('elyx', args, { encoding: 'utf8', maxBuffer: 1e8 }))
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error('Elyx is not installed. Run `npm install --global @elyx-design/cli`.')
    throw error
  }
}

/** The design's values for one frame, with one rule for each layer. */
function readDesign(file, frame, theme) {
  const context = theme === 'dark' ? ['--context', 'appearance=dark'] : []
  const { rules } = elyx('css', file, '--ref', frame, '--format', 'json', ...context)
  return rules.map(({ target, declarations }) => ({
    // The path of layer names, such as `field/value`. Empty for the component itself.
    layer: [...target.sourceRef.split('.').slice(1), ...target.overridePath.split('/').slice(1).map((part) => part.split('.').at(-1))].join('/'),
    isText: declarations.some(({ property }) => property === 'font-size'),
    css: declarations.map(({ property, value }) => `${property}: ${value}`).join('; '),
  }))
}

/** The frame's height in the design. Card's depends on its content and the overlay fills the screen, so they are left out. */
function readHeight(file, frame) {
  if (['card', 'dialog-overlay'].includes(frame)) return 0
  const find = (value) => {
    if (!value || typeof value !== 'object') return undefined
    if (value.localBounds) return value.localBounds.height
    return Object.values(value).map(find).find((height) => height !== undefined)
  }
  return find(elyx('find', file, '--ref', frame)) ?? 0
}

// No reloading, so saving a file while this runs doesn't interrupt it.
const server = await createServer({
  root,
  logLevel: 'error',
  server: { port: 0, host: '127.0.0.1', hmr: false, watch: null },
})
await server.listen()
const browser = await chromium.launch()
const problems = new Map()
let checked = 0

try {
  const page = await browser.newPage()
  page.setDefaultTimeout(10_000)
  page.on('pageerror', (error) => { throw error })
  await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/scripts/check-design/index.html`)
  await page.waitForFunction(() => window.checkDesign)
  const known = await page.evaluate(() => window.checkDesign.names)
  const files = readdirSync(controls).filter((file) => file.endsWith('.elyx')).map((file) => path.basename(file, '.elyx'))
  const unknown = only.filter((name) => !known.includes(name))
  if (unknown.length) throw new Error(`No entry in scripts/check-design/components.tsx for: ${unknown.join(', ')}`)

  for (const name of known.filter((name) => !only.length || only.includes(name))) {
    const file = path.join(controls, `${name}.elyx`)
    const frames = [...readFileSync(file, 'utf8').matchAll(/^export (\S+) = frame/gm)].map((match) => match[1])
    if (!frames.length) throw new Error(`No components found in ${file}`)

    for (const frame of frames) {
      const height = readHeight(file, frame)
      for (const theme of ['light', 'dark']) {
        const rules = readDesign(file, frame, theme)
        const { target, click, hover } = await page.evaluate(([name, frame, dark]) => window.checkDesign.show(name, frame, dark), [name, frame, theme === 'dark'])
        const element = page.locator(`#code ${target}`)

        await page.mouse.move(0, 0)
        if (/-(hover|pressed)$/.test(frame)) await element.hover()
        if (frame.endsWith('-pressed')) await page.mouse.down()
        if (frame.endsWith('-focus')) await page.keyboard.press('Tab')
        if (click) await page.locator(click).click()
        if (hover) await page.locator(hover).hover()

        for (const problem of await page.evaluate(([name, frame, rules, height]) => window.checkDesign.compare(name, frame, rules, height), [name, frame, rules, height])) {
          const where = problems.get(`${frame} | ${problem}`) ?? []
          problems.set(`${frame} | ${problem}`, [...where, theme])
        }
        if (frame.endsWith('-pressed')) await page.mouse.up()
        checked++
      }
    }
    console.log(`${name}: ${frames.length} designs compared, in light and dark`)
  }

  const missing = files.filter((file) => !known.includes(file))
  if (missing.length && !only.length) console.log(`Not checked yet, no code entry: ${missing.join(', ')}`)
} finally {
  await browser.close()
  await server.close()
}

if (problems.size) {
  console.log(`\n${problems.size} differences between the design and the code:`)
  for (const [problem, themes] of problems) {
    const [frame, text] = problem.split(' | ')
    console.log(`  ${frame} (${themes.join(' and ')}): ${text}`)
  }
  process.exitCode = 1
} else {
  console.log(`\nThe code matches the design. ${checked} comparisons, no differences.`)
}
