import type { ReactNode } from 'react'

export function PageHeader({ title, lede, aside }: { title: string; lede?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="wrap grid gap-lg pt-3xl pb-2xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
      <div className="grid gap-md">
        <h1 style={{ fontSize: 'var(--text-display-s)' }}>{title}</h1>
        {lede && <p className="lead">{lede}</p>}
      </div>
      {aside && <div className="lg:justify-self-end">{aside}</div>}
    </header>
  )
}
