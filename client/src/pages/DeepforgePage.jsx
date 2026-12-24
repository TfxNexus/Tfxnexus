import { useLanguage } from '../i18n/context'
import { DEEPFORGE_URL } from '../lib/deepforge'

// The live game in a frame, so it updates whenever the Deepforge repo is deployed.
export function DeepforgePage() {
  const { t } = useLanguage()
  return (
    <div className="max-w-3xl mx-auto py-3">
      <h1 className="sr-only">{t('deepforge.heading')}</h1>
      <iframe src={DEEPFORGE_URL} title={t('deepforge.frame')} className="block w-full h-[calc(100dvh-8rem)] min-h-[640px] border-0" />
      <p className="text-center text-sm mt-2 px-4" style={{ color: 'var(--text-secondary)' }}>
        {t('deepforge.saves')}{' '}
        <a href={DEEPFORGE_URL} target="_blank" rel="noreferrer" className="underline">{t('chess.newTab')}</a>
      </p>
    </div>
  )
}
