import { aiNote, process, processIntro } from '../content'
import { useLang } from '../lang'
import { Section, SectionHead } from './ui'

// Schéma de flux : quatre blocs reliés par des flèches, comme un schéma de signal
export const Process = () => {
  const { t } = useLang()
  return (
    <Section id="process">
      <SectionHead index={3} id="process-title" title={t(processIntro.title)} />

      <ol className="grid gap-10 lg:grid-cols-4 lg:gap-0">
        {process.map((step, index) => (
          <li key={step.title.de} className="relative lg:pr-10">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center border-2 border-blue font-mono text-sm text-blue">
                {String(index + 1).padStart(2, '0')}
              </span>
              {/* Flèche vers l'étape suivante (décorative) */}
              {index < process.length - 1 && (
                <span className="relative hidden h-0.5 flex-1 bg-blue lg:block" aria-hidden="true">
                  <span className="absolute -top-[5px] -right-px size-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-blue" />
                </span>
              )}
            </div>
            <h3 className="mt-5 mb-2 text-xl font-semibold">{t(step.title)}</h3>
            <p className="text-[15px] leading-relaxed text-muted">{t(step.text)}</p>
          </li>
        ))}
      </ol>

      <p className="mt-14 max-w-3xl border-l-2 border-blue bg-surface px-6 py-5 leading-relaxed">{t(aiNote)}</p>
    </Section>
  )
}
