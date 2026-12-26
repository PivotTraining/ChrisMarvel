import { alertEmail, welcomeEmail } from '../../../go-nervous/_lib/emails'

export const dynamic = 'force-dynamic'

/* Shows either email in a browser on preview copies only. The live site answers 404. */
export async function GET(req: Request) {
  if (process.env.VERCEL_ENV === 'production') return new Response('Not found', { status: 404 })
  const u = new URL(req.url)
  const mail =
    u.searchParams.get('mail') === 'alert'
      ? alertEmail('Chris', 'booking@chrismarvelspeaks.com', 'Saturday, December 26 at 5:30 PM Eastern', true, true)
      : welcomeEmail('Chris', '#', u.origin)
  return new Response(mail.html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' } })
}
