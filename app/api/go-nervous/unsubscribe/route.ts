import { NextResponse } from 'next/server'
import { resend, validId } from '../../../go-nervous/_lib/resend'

export const dynamic = 'force-dynamic'

const params = (req: Request) => {
  const u = new URL(req.url)
  return { c: u.searchParams.get('c') || '', s: u.searchParams.get('s') || '' }
}

/* Mail apps post here for one-click unsubscribe. The page's button posts here too. */
export async function POST(req: Request) {
  const { c, s } = params(req)
  if (!validId(c, s)) return new NextResponse('', { status: 400 })
  const done = await resend(`/contacts/${c}`, 'PATCH', { unsubscribed: true }).catch(() => ({ ok: false }))
  return new NextResponse('', { status: done.ok ? 200 : 502 })
}

/* Opening the link only shows the page, because mail scanners open links on their own. */
export async function GET(req: Request) {
  const { c, s } = params(req)
  const to = new URL('/go-nervous/unsubscribe', req.url)
  to.searchParams.set('c', c)
  to.searchParams.set('s', s)
  return NextResponse.redirect(to, 303)
}
