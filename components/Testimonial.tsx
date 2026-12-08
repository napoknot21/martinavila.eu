import type { Testimonial as TestimonialData } from '@/content/types';

/**
 * A client quote under a case study. Renders nothing until a real quote is
 * provided in the content files (no placeholder text in production).
 */
export function Testimonial({
  testimonial: q,
  className = '',
}: {
  testimonial?: TestimonialData;
  className?: string;
}) {
  if (!q?.quote.trim()) return null;
  return (
    <figure className={`border-l-2 border-accent pl-6 ${className}`}>
      <blockquote className="max-w-[52ch] font-display text-h3 text-ink italic">
        <p>“{q.quote}”</p>
      </blockquote>
      <figcaption className="label mt-4 text-muted">
        {q.name} · {q.role}, {q.company}
      </figcaption>
    </figure>
  );
}

export default Testimonial;
