/** Smooth SVG paths for the VCCS area charts (monotone-ish cubic through evenly spaced points). */
export function areaPaths(values: number[], width: number, height: number, max: number) {
  const step = width / (values.length - 1)
  const points = values.map((value, index) => [index * step, height - (value / max) * height] as const)
  const line = points
    .map(([x, y], index) => {
      if (index === 0) return `M ${x} ${y}`
      const [px, py] = points[index - 1] ?? [x, y]
      const cx = (px + x) / 2
      return `C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`
    })
    .join(' ')
  return { line, area: `${line} L ${width} ${height} L 0 ${height} Z`, points }
}

export const VCCS_FONT = { fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif' }
