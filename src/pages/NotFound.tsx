import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="wrap grid justify-items-start gap-lg py-4xl">
      <h1 style={{ fontSize: 'var(--text-display-s)' }}>Nothing recorded here.</h1>
      <p className="lead">This page does not exist, or the species is not in the reference list yet.</p>
      <div className="flex flex-wrap gap-sm">
        <Link to="/" className="btn btn-primary">Back to the start</Link>
        <Link to="/species" className="btn btn-secondary">Browse species</Link>
      </div>
    </section>
  )
}
