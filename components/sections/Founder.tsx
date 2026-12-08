import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { site } from '@/config/site';
import { getContent } from '@/content';
import { localePath, type Locale } from '@/lib/i18n';

/**
 * § 06: who is behind the firm. Name, role and links are always shown; the
 * short bio appears only once provided (`home.founder.bio` in the content files).
 */
export function Founder({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  const f = t.home.founder;
  const a = t.about;
  const links = [
    { label: t.footer.linkedin, href: site.linkedin },
    { label: t.footer.github, href: site.github },
  ];

  return (
    <section className="py-24 md:py-32" aria-labelledby="founder-title">
      <div className="wrap">
        <SectionLabel number={f.number} label={f.label} />
        <Reveal stagger className="grid-12 mt-12 items-end gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <h2 id="founder-title" className="text-h1 text-ink">
              {a.name}
            </h2>
            <p className="label mt-4 text-muted">{a.role}</p>
            <p className="mt-6 max-w-[32ch] font-display text-h2 text-ink italic">{a.motto}</p>
            {f.bio.length > 0 && (
              <div className="measure mt-6 space-y-3 text-muted">
                {f.bio.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}
            <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-ink underline decoration-rule underline-offset-4 hover:text-accent hover:decoration-accent"
                  >
                    {l.label}
                    <span aria-hidden="true" className="text-accent">
                      ↗
                    </span>
                    <span className="sr-only">{t.a11y.externalLink}</span>
                  </a>
                </li>
              ))}
              <li>
                {/* The four-city route doubles as the link to the full story on /about. */}
                <Link
                  href={localePath(locale, t.nav.about.href)}
                  className="label text-muted hover:text-ink"
                >
                  {a.route} <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Founder;
