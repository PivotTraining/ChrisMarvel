import { SAMPLES } from '../../_mail/confirmations'

export const dynamic = 'force-dynamic'

/* Shows each confirmation email with a made-up person, on preview copies only: /api/mail-preview?mail=speaking
   The live site answers 404. */
export async function GET(req: Request) {
  if (process.env.VERCEL_ENV === 'production') return new Response('Not found', { status: 404 })
  const u = new URL(req.url)
  const name = u.searchParams.get('mail') ?? ''
  if (!Object.hasOwn(SAMPLES, name)) {
    const links = Object.keys(SAMPLES).map((k) => `<li><a href="?mail=${k}">${k}</a></li>`).join('')
    return new Response(`<!DOCTYPE html><meta name="viewport" content="width=device-width"><title>Confirmation emails</title><ul style="font:18px/2 sans-serif">${links}</ul>`, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } })
  }
  const mail = SAMPLES[name](u.origin)
  const plain = u.searchParams.has('text')
  return new Response(plain ? mail.text : mail.html, { headers: { 'Content-Type': `${plain ? 'text/plain' : 'text/html'}; charset=utf-8`, 'X-Robots-Tag': 'noindex' } })
}
