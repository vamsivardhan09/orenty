import { permanentRedirect } from 'next/navigation';
import { challengesList } from '@/content/site';

// Challenges live under /lab. Old /careers/<challenge> links keep working.
export function generateStaticParams() {
  return challengesList.map(({ slug }) => ({ slug }));
}

export default async function OldChallengePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect(`/lab/${slug}`);
}
