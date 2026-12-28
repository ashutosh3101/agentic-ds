// The page that `npm run check:design` opens. It shows one component at a time and reads its values.
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'

import '../../src/index.css'
import { components } from './components'

export type Rule = { layer: string; isText: boolean; css: string }

const root = createRoot(document.getElementById('code')!)
const design = document.getElementById('design')!

const wordsOf = (frame: string) => (word: string) => frame.split('-').includes(word)

/** Shows the code for one Elyx frame. Returns what to click, hover, press or focus. */
function show(name: string, frame: string, dark: boolean) {
  const has = wordsOf(frame)
  document.documentElement.classList.toggle('dark', dark)
  flushSync(() => root.render(null)) // Start fresh, so no text or focus is left over.
  flushSync(() => root.render(components[name].render(has)))
  return { target: components[name].target, ...components[name].steps?.(has) }
}

function border(style: CSSStyleDeclaration) {
  // Elyx draws borders inside the box. In code that is an outline, or a border that takes up space.
  const isOutline = style.outlineStyle !== 'none' && style.outlineOffset === `-${style.outlineWidth}`
  const [width, line, color] = isOutline
    ? [style.outlineWidth, style.outlineStyle, style.outlineColor]
    : [style.borderTopWidth, style.borderTopStyle, style.borderTopColor]
  const isHidden = line === 'none' || width === '0px'
  if (isHidden) return 'none'
  return color === 'rgba(0, 0, 0, 0)' ? (isOutline ? 'none' : `${width} invisible`) : `${width} ${color}`
}

function shadow(value: string) {
  const layers = value.split(/,(?![^(]*\))/).map((layer) => layer.trim())
  return layers.filter((layer) => layer !== 'none' && !layer.startsWith('rgba(0, 0, 0, 0)')).sort().join(' + ') || 'none'
}

/** The values that are compared, read the same way from the design and the code. */
function read(element: Element, isText: boolean, isIcon: boolean): Record<string, string> {
  const style = getComputedStyle(element)

  if (isText) {
    const isEmpty = element instanceof HTMLInputElement && !element.value
    return {
      'text color': isEmpty ? getComputedStyle(element, '::placeholder').color : style.color,
      'text size': style.fontSize,
      'text weight': style.fontWeight,
      'line height': style.lineHeight,
      visibility: style.visibility,
      font: style.fontFamily.replaceAll('"', '').split(/ Variable|,/)[0],
    }
  }
  if (isIcon) {
    // Elyx fills an icon's shape with its background. In code it takes the text color.
    const color = element instanceof SVGElement ? style.color : style.backgroundColor
    return { width: style.width, height: style.height, color }
  }

  const isFlex = style.display.includes('flex')
  return {
    padding: `${style.paddingTop} ${style.paddingRight} ${style.paddingBottom} ${style.paddingLeft}`,
    gap: style.columnGap === 'normal' ? '0px' : style.columnGap,
    direction: isFlex ? style.flexDirection : 'none',
    align: isFlex ? style.alignItems : 'none',
    justify: style.justifyContent === 'normal' ? 'flex-start' : style.justifyContent,
    corners: style.borderRadius,
    background: style.backgroundColor,
    border: border(style),
    shadow: shadow(style.boxShadow),
  }
}

/** Compares the shown component with the design's rules, and returns what differs. */
function compare(name: string, frame: string, rules: Rule[], height: number) {
  const { layers: entryLayers, spaces = {} } = components[name]
  const layers = typeof entryLayers === 'function' ? entryLayers(wordsOf(frame)) : entryLayers
  const problems: string[] = []

  for (const { layer, isText, css } of rules) {
    const label = layer || name
    const sample = document.createElement('div')
    sample.style.cssText = css
    design.replaceChildren(sample)

    if (layer in spaces) {
      const [above, below] = spaces[layer].map((selector) => document.querySelector(selector)?.getBoundingClientRect())
      const wanted = getComputedStyle(sample).paddingTop
      const found = above && below ? `${below.top - above.bottom}px` : 'nothing'
      if (wanted !== found) problems.push(`${label} space: design ${wanted}, code ${found}`)
      continue
    }

    // `field/value` looks for `field/value` first, then `value`.
    const parts = layer.split('/')
    const key = parts.map((_, index) => parts.slice(index).join('/')).find((path) => path in layers)
    const element = key === undefined ? null : document.querySelector(layers[key])
    if (!element) {
      problems.push(`${label}: in the design, but not found in the code`)
      continue
    }
    const isIcon = !isText && element instanceof SVGElement
    const wanted = read(sample, isText, isIcon)
    const found = read(element, isText, isIcon)
    for (const key of Object.keys(wanted)) {
      if (wanted[key] !== found[key]) problems.push(`${label} ${key}: design ${wanted[key]}, code ${found[key]}`)
    }
    if (!layer) {
      const codeHeight = element.getBoundingClientRect().height
      if (height && Math.abs(codeHeight - height) > 0.5) problems.push(`${label} height: design ${height}px, code ${codeHeight}px`)
    }
  }
  return problems
}

Object.assign(window, { checkDesign: { show, compare, names: Object.keys(components) } })
