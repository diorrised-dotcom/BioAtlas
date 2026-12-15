export interface Part {
  key: string
  label: string
  value: number
  color: string
}

/** Parts of a whole as one horizontal bar, with a legend table beneath. */
export function StackedBar({ parts, title }: { parts: Part[]; title: string }) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1
  return (
    <figure className="m-0 grid gap-lg">
      <div className="flex h-6 w-full gap-[3px]" role="img" aria-label={`${title}: ${parts.map((p) => `${p.label} ${p.value}`).join(', ')}`}>
        {parts.filter((p) => p.value > 0).map((p) => (
          <span key={p.key} style={{ flexGrow: p.value, flexBasis: 0, background: p.color }} />
        ))}
      </div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr className="rule-bottom">
            <th scope="col" className="label pb-xs font-medium">Category</th>
            <th scope="col" className="label pb-xs text-right font-medium">Records</th>
            <th scope="col" className="label pb-xs text-right font-medium">Share</th>
          </tr>
        </thead>
        <tbody>
          {parts.map((p) => (
            <tr key={p.key} className="rule-bottom">
              <th scope="row" className="py-sm font-medium text-ink">
                <span className="inline-flex items-center gap-sm">
                  <span aria-hidden="true" className="inline-block size-3 rounded-full" style={{ background: p.color }} />
                  {p.label}
                </span>
              </th>
              <td className="num py-sm text-right text-ink">{p.value}</td>
              <td className="num py-sm text-right">{Math.round((p.value / total) * 100)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
