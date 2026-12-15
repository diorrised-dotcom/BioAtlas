const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
const shortFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const numFmt = new Intl.NumberFormat('en-GB')

export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T12:00:00`))
export const formatShortDate = (iso: string) => shortFmt.format(new Date(`${iso}T12:00:00`))
export const formatNumber = (n: number) => numFmt.format(n)

export function todayIso() {
  const d = new Date()
  const off = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - off).toISOString().slice(0, 10)
}
