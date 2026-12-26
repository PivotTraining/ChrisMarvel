import { createHmac, timingSafeEqual } from 'crypto'
import { NextResponse } from 'next/server'
import { alertCaptainsRoomSeat, captainsRoomSeat } from '../../../_mail/confirmations'
import { ALERT_TO, eastern, greetName, line, send } from '../../../_mail/send'
import { resendKey } from '../../../go-nervous/_lib/resend'

export const dynamic = 'force-dynamic'

/* Stripe calls this after a checkout. It sends the seat confirmation for Captain's Room and ignores every other sale,
   because one Stripe account takes payments for several businesses. */
type Field = { key: string; text?: { value?: string | null }; dropdown?: { value?: string | null } }
type Session = {
  id: string
  created: number
  amount_total: number | null
  payment_status: string
  metadata: Record<string, string> | null
  customer_details: { name?: string | null; email?: string | null; phone?: string | null } | null
  custom_fields?: Field[]
}

function signed(raw: string, header: string, secret: string) {
  const parts = header.split(',').map((x) => x.trim().split('='))
  const t = parts.find(([k]) => k === 't')?.[1] ?? ''
  if (!/^\d+$/.test(t) || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false
  const want = Buffer.from(createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex'))
  return parts.some(([k, v]) => k === 'v1' && v?.length === want.length && timingSafeEqual(Buffer.from(v), want))
}

const GROUPS: Record<string, string> = { age10to13: 'Ages 10 to 13', age14to18: 'Ages 14 to 18' }
const DAY = 86_400_000

export async function POST(req: Request) {
  const secret = process.env.CAPTAINS_ROOM_WEBHOOK_SECRET || ''
  if (!secret || !resendKey()) return new NextResponse('', { status: 503 })
  const raw = await req.text()
  if (!signed(raw, req.headers.get('stripe-signature') || '', secret)) return new NextResponse('', { status: 400 })

  const event = JSON.parse(raw) as { type: string; data: { object: Session } }
  const s = event.data.object
  if (event.type !== 'checkout.session.completed' || s.metadata?.program !== 'captains-room-monthly' || s.payment_status !== 'paid') {
    return NextResponse.json({ ignored: true })
  }

  const field = (key: string) => {
    const f = s.custom_fields?.find((x) => x.key === key)
    return line(f?.text?.value ?? f?.dropdown?.value, 80)
  }
  const email = s.customer_details?.email ?? ''
  const fullAthlete = field('athletename')
  const group = GROUPS[field('agegroup')] ?? ''
  const nextPayment = new Date(s.created * 1000 + 45 * DAY).toLocaleDateString('en-US', { timeZone: 'America/New_York', month: 'long', day: 'numeric' })
  const paid = `$${((s.amount_total ?? 9700) / 100).toFixed(2).replace(/\.00$/, '')}`

  const emailed = email
    ? await send(email, captainsRoomSeat({ name: greetName(s.customer_details?.name), athlete: greetName(fullAthlete) || 'Your athlete', group, paid, nextPayment }), `cr-seat-${s.id}`)
    : false
  const alerted = await send(
    ALERT_TO,
    alertCaptainsRoomSeat({ name: line(s.customer_details?.name, 80), email, phone: line(s.customer_details?.phone, 40), athlete: fullAthlete, group, paid, when: eastern(new Date(s.created * 1000)), emailed }),
    `cr-seat-alert-${s.id}`,
    email ? { reply_to: email } : {},
  )
  // Anything but a 2xx makes Stripe try again later. The keys above keep a retry from sending twice within a day.
  return new NextResponse('', { status: (emailed || !email) && alerted ? 200 : 502 })
}
