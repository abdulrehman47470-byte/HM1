const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mkjwgkww';

/**
 * Sends form data to Formspree so submissions land in email.
 * `formName` is included in the payload so it's clear in the email which
 * form on the site was submitted (Contact, Waitlist, Quote, etc).
 */
export async function submitToFormspree(
  formName: string,
  data: Record<string, string | number | boolean | undefined>,
) {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: `New ${formName} submission`, formName, ...data }),
  });

  if (!response.ok) {
    throw new Error('Formspree submission failed');
  }
}
