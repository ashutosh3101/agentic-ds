// Turns tokens.json into src/tokens.css. Run with `npm run tokens` after tokens.json changes.
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const tokens = JSON.parse(readFileSync(new URL('tokens.json', root), 'utf8'))

const slug = (name) => name.toLowerCase()

/** "{brand.brand-600}" -> "var(--brand-600)" */
function reference(value) {
  const path = value.slice(1, -1).split('.')
  const target = path.reduce((node, key) => node?.[key], tokens)
  if (!target?.$value) throw new Error(`tokens.json: ${value} points to nothing`)
  return `var(--${path.at(-1)})`
}

function color(value) {
  if (typeof value === 'string') return reference(value)
  if ((value.alpha ?? 1) === 1) return value.hex
  const [r, g, b] = value.hex.match(/\w\w/g).map((part) => parseInt(part, 16))
  return `rgb(${r} ${g} ${b} / ${value.alpha})`
}

const px = ({ value }) => `${value}px`
// Text is in rem so it still follows the reader's browser font size.
const rem = ({ value }) => `${value / 16}rem`

const group = (name, prefix, format) =>
  Object.entries(tokens[name])
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, token]) => `  --${prefix}${slug(key)}: ${format(token.$value)};`)

const mode = (name) =>
  Object.entries(tokens.semantic[name])
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([role, entries]) =>
      Object.entries(entries)
        .filter(([key]) => !key.startsWith('$'))
        .map(([key, token]) => `  --${slug(role)}-${slug(key)}: ${color(token.$value)};`),
    )

const ramps = ['neutral', 'brand', 'blue', 'red', 'green', 'amber']

const css = [
  '/* Generated from tokens.json by `npm run tokens`. Do not edit by hand. */',
  '',
  ':root {',
  '  /* Color ramps: raw values. Use the roles below instead. */',
  ...ramps.flatMap((name) => group(name, '', color)),
  '',
  '  /* Type */',
  ...group('textsize', 'textsize-', rem),
  ...group('line-height', 'line-height-', String),
  ...group('weight', 'weight-', String),
  '',
  '  /* Spacing, radius, lines, icons */',
  ...group('spacings', 'spacing-', px),
  ...group('Radius', 'radius-', px),
  ...group('stroke', 'stroke-', px),
  ...group('icon-size', 'icon-size-', px),
  '}',
  '',
  '/* Color roles, light */',
  ':root {',
  ...mode('light'),
  '}',
  '',
  '/* Color roles, dark */',
  '.dark {',
  ...mode('dark'),
  '}',
  '',
].join('\n')

const file = new URL('src/tokens.css', root)
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8') !== css) {
    console.error('src/tokens.css does not match tokens.json. Run `npm run tokens`, and never edit it by hand.')
    process.exit(1)
  }
} else {
  writeFileSync(file, css)
  console.log('Wrote src/tokens.css')
}
