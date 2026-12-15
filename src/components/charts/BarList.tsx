export interface BarRow {
  label: string
  sub?: string
  value: number
}

/** Ranked horizontal bars, values in tabular figures, baseline at zero. */
export function BarList({ rows, title, highlightFirst = true }: { rows: BarRow[]; title: string; highlightFirst?: boolean }) {
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{title}</caption>
      <thead className="sr-only">
        <tr><th scope="col">Name</th><th scope="col">Records</th></tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.label} className="rule-bottom">
            <th scope="row" className="w-[45%] py-sm pr-md align-middle font-medium text-ink">
              {r.label}
              {r.sub && <span className="label block">{r.sub}</span>}
            </th>
            <td className="py-sm align-middle">
              <div className="flex items-center gap-sm">
                <span
                  aria-hidden="true"
                  className="block h-3"
                  style={{
                    width: `${(r.value / max) * 100}%`,
                    minWidth: 2,
                    background: highlightFirst && i === 0 ? 'var(--color-accent)' : 'var(--color-sage)',
                    borderRadius: '0 2px 2px 0',
                  }}
                />
                <span className="num text-ink">{r.value}</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
