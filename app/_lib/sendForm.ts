/* Sends a form to our own address first. That emails the person back and alerts the business inbox.
   If our address can't take it, the form service we used before still does, so a name is never lost.
   Returns true when the person was emailed. */
const LIVE_HOST = /(^|\.)chrismarvelspeaks\.com$/

export async function sendForm(form: HTMLFormElement, url: string): Promise<boolean> {
  const data = new FormData(form)
  const own = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(data)),
  })
    .then(async (r) => (r.ok ? ((await r.json()) as { ok: boolean; emailed: boolean }) : null))
    .catch(() => null)
  if (own?.ok) return own.emailed
  // Preview copies of the site never email anybody.
  if (!LIVE_HOST.test(window.location.hostname)) return true
  const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error('not ok')
  return false
}
