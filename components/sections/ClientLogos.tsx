import { existsSync } from 'node:fs';
import path from 'node:path';
import { site } from '@/config/site';

/**
 * Strip of client logos, monochrome. Only the logos listed in
 * `site.clientLogos` (usage approved) whose file exists in /public are shown;
 * with none, nothing renders.
 */
export function ClientLogos({ label }: { label: string }) {
  const logos = site.clientLogos.filter((logo) =>
    existsSync(path.join(process.cwd(), 'public', logo.src)),
  );
  if (logos.length === 0) return null;
  return (
    <div className="mt-20 border-t border-rule pt-8">
      <h3 className="label text-muted">{label}</h3>
      <ul className="mt-8 flex flex-wrap items-center gap-x-14 gap-y-8">
        {logos.map((logo) => (
          <li key={logo.src}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, SVG/PNG as is */}
            <img
              src={logo.src}
              alt={logo.name}
              className="h-8 w-auto opacity-70 grayscale transition-opacity hover:opacity-100"
              loading="lazy"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClientLogos;
