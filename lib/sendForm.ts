/**
 * Sends a form to one of our API routes. Resolves to nothing when it was received,
 * or to a message that can be shown to the visitor as it is.
 */
export async function sendForm(
  url: string,
  data: Record<string, unknown>,
  fallbackMessage: string
): Promise<string | undefined> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).catch(() => null); // no internet connection

  if (res?.ok) return undefined;
  const reply = await res?.json().catch(() => null);
  return reply?.error || fallbackMessage;
}
