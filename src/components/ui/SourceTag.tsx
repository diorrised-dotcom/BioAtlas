import { useI18n } from '../../i18n/I18nProvider'
import type { ObservationSource } from '../../types'

export function SourceTag({ source }: { source: ObservationSource }) {
  const { t } = useI18n()
  return source === 'sample' ? (
    <span className="tag tag-sample">{t('sample.badge')}</span>
  ) : (
    <span className="tag tag-local">{t('local.badge')}</span>
  )
}

export function LiveTag({ children = 'Live from GBIF' }: { children?: string }) {
  return <span className="tag tag-live">{children}</span>
}
