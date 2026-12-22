import { useLanguage } from '../i18n/context'
import { KNIGHTFALL_URL } from '../lib/knightfall'

// The game is the live Knightfall app in a frame, so it updates whenever that repo is deployed.
export function ChessPage() {
  const { t } = useLanguage()
  return (
    <div className="max-w-6xl mx-auto py-3">
      <h1 className="sr-only">{t('chess.heading')}</h1>
      <iframe
        src={KNIGHTFALL_URL}
        title={t('chess.frame')}
        allow="clipboard-write"
        className="block w-full h-[calc(100dvh-6rem)] min-h-[640px] border-0"
      />
      <p className="text-center text-sm mt-2">
        <a href={KNIGHTFALL_URL} target="_blank" rel="noreferrer" className="underline" style={{ color: 'var(--text-secondary)' }}>
          {t('chess.newTab')}
        </a>
      </p>
    </div>
  )
}
