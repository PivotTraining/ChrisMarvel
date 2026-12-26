/* Everything the forms share: who the mail is from, what a form may put in an email, and the sending itself. */
import { hash, resend } from '../go-nervous/_lib/resend'
import { REPLY, type Mail } from './template'

export const FROM = `Chris Marvel Davis <${REPLY}>`
/** Where the alerts about new sign-ups and questions land. */
export const ALERT_TO = REPLY

const FAILED = { ok: false, status: 0, data: {} as Record<string, unknown> }
export const quiet = async (work: ReturnType<typeof resend>) => work.catch(() => FAILED)

/** Sends one email. `key` stops the same one going out twice within a day. True when it went, or already had. */
export async function send(to: string, mail: Mail, key: string, extra: { reply_to?: string; headers?: Record<string, string> } = {}) {
  const r = await quiet(resend('/emails', 'POST', { from: FROM, to: [to], reply_to: REPLY, ...mail, ...extra }, { 'Idempotency-Key': key }))
  return r.ok || r.status === 409
}

export const dayKey = (what: string, ...parts: string[]) => `${what}-${new Date().toISOString().slice(0, 10)}-${hash(parts.join('|'))}`

export const eastern = (d: Date) =>
  d.toLocaleString('en-US', { timeZone: 'America/New_York', weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET'

/* A small brake on repeat posts from one address. Each server keeps its own count. */
const seen = new Map<string, number[]>()
export function tooMany(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  const now = Date.now()
  const recent = (seen.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  seen.set(ip, recent)
  if (seen.size > 5000) seen.clear()
  return recent.length > 5
}

export const cleanEmail = (v: unknown) => {
  const s = String(v ?? '').trim().toLowerCase()
  return s.length <= 254 && /^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/.test(s) ? s : ''
}

/** One line of typed text, for the alert that only the office reads. */
export const line = (v: unknown, max = 200) =>
  String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)

/** A longer note, with its line breaks kept. */
export const note = (v: unknown, max = 5000) =>
  String(v ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max)

/* Anybody can type somebody else's address into a form. So a confirmation never repeats text that holds a link
   or an address, and these forms can't be used to mail an ad to a stranger. */
const LINKY = /https?:|www\.|@|\b[a-z0-9-]+\.[a-z]{2,}(?=$|[^a-z])/i
export const safe = (s: string) => (LINKY.test(s) ? '' : s)

const TITLES = /^(dr|mr|mrs|ms|miss|rev|reverend|pastor|bishop|coach|principal|prof|professor|superintendent)\.?$/i
/** The name to say hi with: the first name, or the whole name when it opens with a title. */
export function greetName(v: unknown) {
  const s = line(v)
  if (!s || s.length > 40 || /[<>/]/.test(s) || !safe(s)) return ''
  const first = s.split(' ')[0]
  const hello = TITLES.test(first) ? s : first
  return hello[0].toUpperCase() + hello.slice(1)
}
