import { NextResponse } from 'next/server'
import { alertCaptainsRoomQuestion, alertSpeaking, captainsRoomQuestion, speakingInquiry } from '../../_mail/confirmations'
import { ALERT_TO, cleanEmail, dayKey, eastern, greetName, line, note, safe, send, tooMany } from '../../_mail/send'
import { resendKey } from '../../go-nervous/_lib/resend'

export const dynamic = 'force-dynamic'

/* The homepage speaking form and the Captain's Room question form. Emails the person back, then alerts booking@.
   On any error the form falls back to the older form service. */
export async function POST(req: Request) {
  if (!resendKey()) return NextResponse.json({ ok: false }, { status: 503 })
  let body: Record<string, unknown>
  try {
    body = Object(await req.json())
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  if (body.botcheck) return NextResponse.json({ ok: true, emailed: false })
  const form = body.form
  const email = cleanEmail(body.email)
  if (!email || (form !== 'speaking' && form !== 'captains-room')) return NextResponse.json({ ok: false }, { status: 400 })
  if (tooMany(req)) return NextResponse.json({ ok: false, reason: 'busy' }, { status: 429 })

  const hello = greetName(body.name)
  const who = { name: line(body.name, 80), email, when: eastern(new Date()) }
  const text = note(body.message)

  let mail, alert
  if (form === 'speaking') {
    const organization = line(body.organization)
    const eventType = line(body.event_type)
    mail = speakingInquiry({ name: hello, organization: safe(organization), eventType: safe(eventType), message: safe(text) })
    alert = (emailed: boolean) => alertSpeaking({ ...who, organization, eventType, message: text, phone: line(body.phone, 40), emailed })
  } else {
    mail = captainsRoomQuestion({ name: hello, question: safe(text) })
    alert = (emailed: boolean) => alertCaptainsRoomQuestion({ ...who, question: text, age: line(body.athlete_age, 10), emailed })
  }

  const emailed = await send(email, mail, dayKey(`${form}-reply`, email))
  const alerted = await send(ALERT_TO, alert(emailed), dayKey(`${form}-alert`, email, JSON.stringify(body)), { reply_to: email })
  // No alert means nobody at the office knows, so the older form service tells them.
  if (!alerted) return NextResponse.json({ ok: false }, { status: 502 })
  return NextResponse.json({ ok: true, emailed })
}
