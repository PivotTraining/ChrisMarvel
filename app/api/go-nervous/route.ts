import { NextResponse } from 'next/server'
import { alertEmail, SITE, welcomeEmail } from '../../go-nervous/_lib/emails'
import { hash, resend, resendKey, segmentId, signId } from '../../go-nervous/_lib/resend'

export const dynamic = 'force-dynamic'

const FROM = process.env.GO_NERVOUS_FROM || 'Chris Marvel Davis <booking@chrismarvelspeaks.com>'
const REPLY_TO = process.env.GO_NERVOUS_REPLY_TO || 'booking@chrismarvelspeaks.com'
const ALERT_TO = process.env.GO_NERVOUS_ALERT_TO || 'booking@chrismarvelspeaks.com'

/* A small brake on repeat posts from one address. Each server keeps its own count. */
const seen = new Map<string, number[]>()
function tooMany(ip: string) {
  const now = Date.now()
  const recent = (seen.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  seen.set(ip, recent)
  if (seen.size > 5000) seen.clear()
  return recent.length > 5
}

const cleanName = (v: unknown) => {
  const s = String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim()
  return s.length > 40 || /https?:|www\.|[/@]|\.\w{2,}/i.test(s) ? '' : s
}

/* Saves the reader to the list, sends the welcome, then sends the alert.
   If this can't take the sign-up, it answers with an error and the form falls
   back to the older form service, so a name is never lost. */
export async function POST(req: Request) {
  if (!resendKey()) return NextResponse.json({ ok: false }, { status: 503 })

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  if (body.botcheck) return NextResponse.json({ ok: true, emailed: false })

  const email = String(body.email ?? '').trim().toLowerCase()
  const name = cleanName(body.name)
  if (email.length > 254 || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/.test(email)) {
    return NextResponse.json({ ok: false, reason: 'email' }, { status: 400 })
  }
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  if (tooMany(ip)) return NextResponse.json({ ok: false, reason: 'busy' }, { status: 429 })

  const quiet = async (work: ReturnType<typeof resend>) => work.catch(() => ({ ok: false, status: 0, data: {} as Record<string, unknown> }))
  const seg = segmentId()
  const path = `/contacts/${encodeURIComponent(email)}`

  let contactId = ''
  let saved = false
  const made = await quiet(
    resend('/contacts', 'POST', { email, first_name: name || undefined, unsubscribed: false, ...(seg ? { segments: [{ id: seg }] } : {}) }),
  )
  if (made.ok && typeof made.data.id === 'string') {
    contactId = made.data.id
    saved = true
  } else {
    const found = await quiet(resend(path, 'GET'))
    if (found.ok && typeof found.data.id === 'string') {
      contactId = found.data.id
      saved = seg ? (await quiet(resend(`${path}/segments/${seg}`, 'POST'))).ok : true
    }
  }

  const unsubscribe = contactId
    ? `${SITE}/go-nervous/unsubscribe?c=${contactId}&s=${signId(contactId)}`
    : `mailto:${REPLY_TO}?subject=Unsubscribe`
  const oneClick = contactId ? `${SITE}/api/go-nervous/unsubscribe?c=${contactId}&s=${signId(contactId)}` : ''

  const day = new Date().toISOString().slice(0, 10)
  const mail = welcomeEmail(name, unsubscribe)
  const welcome = await quiet(
    resend(
      '/emails',
      'POST',
      {
        from: FROM,
        to: [email],
        reply_to: REPLY_TO,
        ...mail,
        headers: oneClick
          ? { 'List-Unsubscribe': `<${oneClick}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
          : { 'List-Unsubscribe': `<${unsubscribe}>` },
      },
      // One welcome per address per day, however many times the form is pressed.
      { 'Idempotency-Key': `gn-welcome-${day}-${hash(email)}` },
    ),
  )
  const emailed = welcome.ok || welcome.status === 409

  const when = new Date().toLocaleString('en-US', { timeZone: 'America/New_York', weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' Eastern'
  const alert = await quiet(
    resend('/emails', 'POST', { from: FROM, to: [ALERT_TO], reply_to: email, ...alertEmail(name, email, when, emailed, saved) }, {
      'Idempotency-Key': `gn-alert-${day}-${hash(email)}`,
    }),
  )

  // No alert means nobody at the office knows about this sign-up, so the older form service tells them.
  if (!alert.ok && alert.status !== 409) return NextResponse.json({ ok: false }, { status: 502 })
  return NextResponse.json({ ok: true, emailed })
}
