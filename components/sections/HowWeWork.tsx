import { SectionLabel } from '@/components/SectionLabel';
import { ProcessSteps } from '@/components/services/ProcessSteps';
import { getContent } from '@/content';
import type { Locale } from '@/lib/i18n';

const VIES_URL = 'https://ec.europa.eu/taxation_customs/vies/';

/** § 07, navy band: the four steps of an engagement, then the commercial terms. */
export function HowWeWork({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const p = t.home.process;
  return (
    <section data-header="dark" className="on-ink py-24 md:py-32" aria-labelledby="how-title">
      <div className="wrap">
        <SectionLabel number={p.number} label={p.label} />
        <h2 id="how-title" className="mt-8 text-h1 text-white">
          {p.title}
        </h2>
        <ProcessSteps steps={p.steps} />
        <ul className="mt-16 flex flex-wrap gap-2.5 border-t border-line pt-6">
          {p.terms.map((term) => (
            <li key={term} className="label rounded-[4px] border border-line px-3 py-1.5 text-sky">
              {term}
            </li>
          ))}
          <li className="label px-1 py-1.5">
            <a
              href={VIES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 hover:text-sky"
            >
              {t.legal.vatCheck}
              <span className="sr-only"> {t.a11y.externalLink}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default HowWeWork;
