// Finds new tokens, and values in the code that are not tokens.
//   npm run check:tokens                      this project
//   npm run check:tokens -- tests/details/B1  another copy of it
//   npm run check:tokens -- --approve         accept what is there now. Only after Ashutosh says yes.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const project = path.resolve(import.meta.dirname, '../..')
const approve = process.argv.includes('--approve')
const other = process.argv.slice(2).find((arg) => !arg.startsWith('--'))
const root = other ? path.resolve(other) : project
const approvedFile = path.join(import.meta.dirname, 'approved.json')
const approved = existsSync(approvedFile) ? JSON.parse(readFileSync(approvedFile, 'utf8')) : { tokens: [], values: {} }
if (approve && other) throw new Error('Approve only this project, not a copy.')

const read = (file) => readFileSync(path.join(root, file), 'utf8')
const files = ['src', '.storybook']
  .filter((folder) => existsSync(path.join(root, folder)))
  .flatMap((folder) => readdirSync(path.join(root, folder), { recursive: true }).map((file) => path.join(folder, file)))
  .filter((file) => /\.(tsx?|css)$/.test(file) && file !== path.join('src', 'tokens.css'))
  .sort()

/** Blanks out comments, and keeps the line numbers. */
const withoutComments = (code) =>
  code.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' ')).replace(/(^|\s)\/\/.*$/gm, '$1')

// 1. Tokens: every value in tokens.json, and every CSS variable set in the code.
const tokens = new Set()
const collect = (node, names = []) => {
  if (node?.$value !== undefined) tokens.add(`tokens.json: ${names.join('.')}`)
  else if (node && typeof node === 'object') Object.entries(node).forEach(([name, child]) => collect(child, [...names, name]))
}
const json = JSON.parse(read('tokens.json'))
collect(json)
const variables = new Set([...read('src/tokens.css').matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]))
for (const file of files) {
  for (const [, name] of withoutComments(read(file)).matchAll(/(?<![\w(-])(--[\w-]+)(?:-\*)?["']?\s*:/g)) {
    variables.add(name)
    tokens.add(`${file}: ${name}`)
  }
}

// 2. Values in the code. Tailwind's spacing step is 4px.
const steps = new Set(['0', 'px', 'auto', 'full', ...Object.values(json.spacings).flatMap(({ $value }) => ($value ? String($value.value / 4) : []))])
const weights = { thin: 100, extralight: 200, light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 }
const tokenWeights = new Set(Object.values(json.weight).map((token) => token.$value))
const theme = read('src/index.css')
const inTheme = (name) => theme.includes(`--${name}:`)
const palette = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|taupe|mauve|mist|olive'
const paint = '(?:bg|text|border(?:-[xytrblse])?|outline|ring(?:-offset)?|inset-ring|fill|stroke|shadow|inset-shadow|drop-shadow|text-shadow|from|via|to|decoration|divide|placeholder|caret|accent)'
const rawColor = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i
const rawLength = /(?<![\w-])-?\d*\.?\d+(?:px|rem|em|pt)\b/

/** Drops `hover:`, `!` and the minus sign, so `hover:-mt-2!` becomes `mt-2`. */
function utility(name) {
  let depth = 0
  let start = 0
  ;[...name].forEach((letter, index) => {
    if ('[('.includes(letter)) depth++
    else if (')]'.includes(letter)) depth--
    else if (letter === ':' && depth === 0) start = index + 1
  })
  return name.slice(start).replace(/^!|!$/g, '').replace(/^-/, '')
}

/** What is wrong with a class name, or nothing. */
function problem(name) {
  const base = utility(name)
  let match
  for (const [, variable] of name.matchAll(/(--[\w-]+)(?![\w-]|\s*:)/g)) {
    if (!variables.has(variable) && !variable.startsWith('--radix-') && /[([]/.test(base)) return `${variable} is not a token`
  }
  if (/^(?:bg|text|border|outline|ring|fill|stroke|shadow|rounded|font|leading|tracking|gap|space|[pm][xytrblse]?)(?:-[xy])?-\$\{/.test(base)) return 'built from parts, so it cannot be checked'
  if (new RegExp(`^${paint}-(?:(?:${palette})-\\d+|white|black)(?:/.+)?$`).test(base)) return "one of Tailwind's own colors, not a token"
  if ((match = base.match(new RegExp(`^${paint}-([a-z][a-z-]*|\\(--[\\w-]+\\))/(.+)$`))) && (match[1].startsWith('(') || inTheme(`color-${match[1]}`))) return 'a token made see-through, which is a new color'
  if ((match = base.match(/^(?:[pm][xytrblse]?|gap(?:-[xy])?|space-[xy]|scroll-[pm][xytrblse]?)-([\d.]+|px|auto|full)$/)) && !steps.has(match[1])) return `${match[1] * 4}px is not on the spacing scale`
  if ((match = base.match(/^text-(xs|sm|base|lg|\d?xl)(?:\/.+)?$/)) && !inTheme(`text-${match[1]}`)) return 'not one of the text sizes'
  if (/^text-(?:xs|sm|base|\d?xl)\/.+$/.test(base) || /^(?:leading|tracking)-(?!\[|\()\S+$/.test(base)) return 'line height and letter spacing come with the text size'
  if ((match = base.match(/^font-([a-z]+)$/)) && weights[match[1]] && !tokenWeights.has(weights[match[1]])) return 'not one of the font weights'
  if ((match = base.match(/^rounded(?:-(?:[trblse]|[trbl][trbl]|[se][se]))?(?:-(xs|sm|md|lg|\d?xl|full))?$/)) && !(match[1] && inTheme(`radius-${match[1]}`))) return 'not one of the corner sizes'
  if (/^(?:shadow|inset-shadow|drop-shadow|text-shadow)(?:-(?:2xs|xs|sm|md|lg|xl|2xl))?$/.test(base)) return 'there are no shadow tokens'
  if ((match = base.match(/^([a-z-]*)-?\[(.+)\](?:\/.+)?$/))) {
    const value = match[2].replaceAll('_', ' ')
    if (rawColor.test(value)) return 'a raw color'
    // Widths and heights have no tokens, so they are free.
    if (!/^(?:w|h|size|min-w|min-h|max-w|max-h|basis|columns|grid-cols|grid-rows)-?$/.test(match[1]) && rawLength.test(value)) return 'a raw size'
  }
}

const styled = /(?:^|[\s{,;])(?:color|background(?:-?color)?|border(?:-?(?:color|radius))?|outline(?:-?color)?|fill|stroke|padding\w*|padding-[\w-]+|margin\w*|margin-[\w-]+|gap|row-?gap|column-?gap|font-?size|font-?weight|line-?height|letter-?spacing|box-?shadow)["']?\s*:\s*([^;,}\n]+)/gi
const namedColor = /^(?:black|white|gr[ae]y|silver|red|maroon|orange|yellow|gold|olive|lime|green|teal|aqua|cyan|blue|navy|purple|violet|fuchsia|magenta|pink|brown|(?:dark|light|medium|deep|pale|hot)[a-z]+)$/i
const found = []
for (const file of files) {
  const code = withoutComments(read(file))
  const styleLines = new Set()
  for (const block of code.matchAll(/style=\{\{[\s\S]*?\}\}/g)) {
    const first = code.slice(0, block.index).split('\n').length - 1
    block[0].split('\n').forEach((_, index) => styleLines.add(first + index))
  }
  code.split('\n').forEach((line, index) => {
    const add = (value, why) => found.push({ file, line: index + 1, value, why })
    const rest = file.endsWith('.css')
      ? line.replace(/@apply ([^;]+)/g, (_, names) => (names.split(/\s+/).forEach((name) => { const why = problem(name); if (why) add(name, why) }), ''))
      : line
    if (!file.endsWith('.css')) {
      for (const piece of line.split(/[\s"'`]+/)) {
        const name = piece.replace(/^[{(,]+|[,;>})]+$/g, (edge, at) => (at === 0 ? '' : edge.startsWith(')') && piece.includes('(') ? ')' : ''))
        const why = name && problem(name)
        if (why) add(name, why)
      }
    }
    // Colors outside class names, such as fill="#fff" and style={{ color: '#fff' }}.
    const plain = rest.replace(/[^\s"'`]*\[[^\]]*\][^\s"'`]*/g, '')
    const color = plain.match(/(?<![\w/&])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b(?!-)|\b(?:rgba?|hsla?|hwb|oklab|oklch)\([^)]*\)/i)
    if (color && !/href=|location|hash/.test(line)) add(color[0], 'a raw color')
    if (file.endsWith('.css') || styleLines.has(index)) {
      for (const [, value] of plain.matchAll(styled)) {
        const text = value.trim().replace(/^["']|["']$/g, '')
        if (rawLength.test(text) || (!file.endsWith('.css') && /^-?[1-9][\d.]*$/.test(text))) add(text, 'a raw size')
        else if (namedColor.test(text)) add(text, 'a raw color')
      }
    }
  })
}

const problems = []
if (!other) {
  try {
    execFileSync('node', [path.join(root, 'scripts/build-tokens.mjs'), '--check'], { stdio: 'pipe' })
  } catch (error) {
    problems.push(String(error.stderr).trim())
  }
}

if (approve) {
  const values = {}
  for (const { file, value } of found) (values[file] ??= new Set()).add(value)
  const lists = Object.fromEntries(Object.entries(values).map(([file, set]) => [file, [...set].sort()]))
  writeFileSync(approvedFile, JSON.stringify({ tokens: [...tokens].sort(), values: lists }, null, 2) + '\n')
  console.log(`Approved ${tokens.size} tokens and ${Object.values(lists).flat().length} other values.`)
} else {
  for (const token of tokens) if (!approved.tokens.includes(token)) problems.push(`New token  ${token}`)
  for (const { file, line, value, why } of found) {
    if (!approved.values[file]?.includes(value)) problems.push(`Not a token  ${file}:${line}  ${value}  (${why})`)
  }
}
if (problems.length > 0) {
  console.error(problems.join('\n'))
  console.error(`\n${problems.length} to fix. Use an existing token, or ask before adding one.`)
  process.exit(1)
}
if (!approve) console.log(`No new tokens, and no new values outside them. ${files.length} files checked.`)
