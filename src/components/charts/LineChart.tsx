import { useId } from 'react'

export interface Point {
  label: string
  value: number
}

interface Props {
  data: Point[]
  height?: number
  title: string
  /** Text alternative summarising the series. */
  summary: string
  compact?: boolean
  stroke?: string
}

/** A single series over time, drawn as inline SVG. Baseline at zero. */
export function LineChart({ data, height = 260, title, summary, compact = false, stroke = 'var(--color-accent)' }: Props) {
  const id = useId()
  const W = 720
  const H = height
  const pad = compact ? { t: 6, r: 4, b: 6, l: 4 } : { t: 16, r: 16, b: 32, l: 36 }
  const max = Math.max(1, ...data.map((d) => d.value))
  const niceMax = compact ? max : Math.ceil(max / 4) * 4 || 4
  const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, data.length - 1)
  const y = (v: number) => H - pad.b - (v / niceMax) * (H - pad.t - pad.b)
  const path = data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ')
  const area = `${path} L${x(data.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`
  const ticks = compact ? [] : [0, niceMax / 4, niceMax / 2, (3 * niceMax) / 4, niceMax]
  const peak = data.reduce((a, d, i) => (d.value > data[a].value ? i : a), 0)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-labelledby={`${id}-t ${id}-d`} preserveAspectRatio="none" style={compact ? { height } : undefined}>
      <title id={`${id}-t`}>{title}</title>
      <desc id={`${id}-d`}>{summary}</desc>
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.22" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line className="chart-grid" x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} />
          <text className="chart-axis" x={pad.l - 8} y={y(t) + 4} textAnchor="end">{t}</text>
        </g>
      ))}
      <path d={area} fill={`url(#${id}-fill)`} />
      <path d={path} className="chart-line" style={{ stroke }} vectorEffect="non-scaling-stroke" />
      {!compact &&
        data.map((d, i) => (
          <text key={d.label + i} className="chart-axis" x={x(i)} y={H - 8} textAnchor="middle">{d.label}</text>
        ))}
      {!compact && (
        <g>
          <circle cx={x(peak)} cy={y(data[peak].value)} r={5} fill="var(--color-paper)" stroke={stroke} strokeWidth={2} />
          <text className="chart-axis" x={x(peak)} y={y(data[peak].value) - 12} textAnchor="middle" style={{ fill: 'var(--color-ink)' }}>
            {data[peak].value}
          </text>
        </g>
      )}
    </svg>
  )
}
