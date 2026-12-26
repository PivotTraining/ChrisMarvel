import { createHash, createHmac, timingSafeEqual } from 'crypto'

const API = 'https://api.resend.com'
export const resendKey = () => process.env.RESEND_API_KEY || ''
export const segmentId = () => process.env.GO_NERVOUS_SEGMENT_ID || ''

export async function resend(path: string, method: string, body?: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(API + path, {
    method,
    headers: { Authorization: `Bearer ${resendKey()}`, 'Content-Type': 'application/json', ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
  })
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
  return { ok: res.ok, status: res.status, data }
}

/* The unsubscribe link carries the list entry's id and a signature, never the
   reader's email address, so nobody can remove somebody else by guessing. */
const secret = () => process.env.GO_NERVOUS_LINK_SECRET || resendKey()
export const signId = (id: string) => createHmac('sha256', secret()).update(`unsubscribe:${id}`).digest('hex').slice(0, 32)
export function validId(id: string, sig: string) {
  if (!secret() || !/^[a-f0-9-]{36}$/i.test(id) || !/^[a-f0-9]{32}$/.test(sig)) return false
  return timingSafeEqual(Buffer.from(signId(id)), Buffer.from(sig))
}
export const hash = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 40)
