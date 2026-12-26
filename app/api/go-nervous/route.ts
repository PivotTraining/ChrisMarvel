import { NextResponse } from 'next/server'
import { alertGoNervous, goNervousSignup } from '../../_mail/confirmations'
import { ALERT_TO, cleanEmail, dayKey, eastern, greetName, line, quiet, send, tooMany } from '../../_mail/send'
import { REPLY, SITE } from '../../_mail/template'
import { resend, resendKey, segmentId, signId } from '../../go-nervous/_lib/resend'

export const dynamic = 'force-dynamic'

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

  const email = cleanEmail(body.email)
  const name = greetName(body.name)
  if (!email) return NextResponse.json({ ok: false, reason: 'email' }, { status: 400 })
  if (tooMany(req)) return NextResponse.json({ ok: false, reason: 'busy' }, { status: 429 })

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
    : `mailto:${REPLY}?subject=Unsubscribe`
  const oneClick = contactId ? `${SITE}/api/go-nervous/unsubscribe?c=${contactId}&s=${signId(contactId)}` : ''

  // One welcome per address per day, however many times the form is pressed.
  const emailed = await send(email, goNervousSignup({ name, unsubscribe }), dayKey('gn-welcome', email), {
    headers: oneClick
      ? { 'List-Unsubscribe': `<${oneClick}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
      : { 'List-Unsubscribe': `<${unsubscribe}>` },
  })
  const alerted = await send(ALERT_TO, alertGoNervous({ name: line(body.name, 80), email, when: eastern(new Date()), emailed, saved }), dayKey('gn-alert', email), { reply_to: email })

  // No alert means nobody at the office knows about this sign-up, so the older form service tells them.
  if (!alerted) return NextResponse.json({ ok: false }, { status: 502 })
  return NextResponse.json({ ok: true, emailed })
}
