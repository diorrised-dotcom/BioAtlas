import { Link } from 'react-router-dom'
import { PLACE_PHOTOS } from '../../data/photos'
import { useI18n, type Locale } from '../../i18n/I18nProvider'
import { Wordmark } from './SiteHeader'

export function SiteFooter() {
  const { t, locale, setLocale } = useI18n()
  const hero = PLACE_PHOTOS.huntewiesen
  return (
    <footer className="band-2 rule-top">
      <div className="wrap grid gap-2xl py-3xl">
        <div className="grid gap-lg lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div className="grid gap-md">
            <Wordmark />
            <p className="max-w-[34ch]" style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', color: 'var(--color-ink)', lineHeight: 1.2 }}>
              {t('footer.tagline')}
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-lg gap-y-xs lg:justify-end">
            <Link className="link" to="/map">{t('nav.map')}</Link>
            <Link className="link" to="/species">{t('nav.species')}</Link>
            <Link className="link" to="/contribute">{t('nav.contribute')}</Link>
            <Link className="link" to="/dashboard">{t('nav.dashboard')}</Link>
            <Link className="link" to="/about">{t('nav.about')}</Link>
          </nav>
        </div>

        <div className="rule-top grid gap-lg pt-lg md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <p className="credit max-w-[52ch]">{t('footer.prototype')} Map data from OpenStreetMap contributors. Live occurrence counts from GBIF.org.</p>
          <p className="credit max-w-[52ch]">
            Photographs from Wikimedia Commons, credited beside each image. Opening photograph: Bornhorster Huntewiesen nature reserve, Oldenburg, by{' '}
            <a href={hero.page} target="_blank" rel="noreferrer">{hero.author}</a>, {hero.license}.
          </p>
          <fieldset className="m-0 flex items-center gap-xs border-0 p-0">
            <legend className="sr-only">{t('footer.language')}</legend>
            {(['en', 'de'] as Locale[]).map((l) => (
              <button key={l} type="button" className="chip" aria-pressed={locale === l} onClick={() => setLocale(l)} lang={l}>
                {l === 'en' ? 'English' : 'Deutsch'}
              </button>
            ))}
          </fieldset>
        </div>
      </div>
    </footer>
  )
}
