import { socialImage } from '@/components/brand/socialImage';

export const dynamic = 'force-static';

/** Open Graph image, generated once at build time. */
export function GET(): Response {
  return socialImage();
}
