/* One design for every confirmation email.
   The bones never change: art, one opening line, one button, the details, a word from Chris, the address.
   A look changes the color, the type and the art. A new email is one more function in confirmations.ts.
   Tables and inline styles on purpose, because that is what mail apps read. */

export const SITE = 'https://chrismarvelspeaks.com'
export const REPLY = 'booking@chrismarvelspeaks.com'
const ADDRESS = 'Chris Marvel LLC, 165 Jackson Drive, Chagrin Falls, Ohio 44022'

export type Mail = { subject: string; html: string; text: string }
export type LookName = 'goNervous' | 'captainsRoom' | 'speaking'
type Paper = { page: string; card: string; ink: string; soft: string; rule: string }
type Look = { paper: Paper; night?: boolean; accent: string; onAccent: string; button: string; onButton: string; altBg: string; altInk: string; bigInk: string; head: string; body: string }

const ARCHIVO = "Archivo,'Helvetica Neue',Helvetica,Arial,sans-serif"
const MONT = "Montserrat,'Helvetica Neue',Helvetica,Arial,sans-serif"
const PLAIN = "'Helvetica Neue',Helvetica,Arial,sans-serif"
const SERIF = "Newsreader,Georgia,'Times New Roman',serif"

const DAY: Paper = { page: '#ebe7e1', card: '#ffffff', ink: '#141414', soft: '#5d5a56', rule: '#dcd8d2' }
/* Matches the GO NERVOUS book page: a dark hallway with orange light behind the door. */
const HALLWAY: Paper = { page: '#0b0a0a', card: '#0b0a0a', ink: '#f6efe9', soft: '#b8aca2', rule: '#3a322d' }

export const LOOKS: Record<LookName, Look> = {
  goNervous: { paper: HALLWAY, night: true, accent: '#FE5722', onAccent: '#111111', button: '#FE5722', onButton: '#111111', altBg: '#0b0a0a', altInk: '#FE5722', bigInk: '#FE5722', head: ARCHIVO, body: SERIF },
  captainsRoom: { paper: DAY, accent: '#0B1530', onAccent: '#ffffff', button: '#2563EB', onButton: '#ffffff', altBg: '#0B1530', altInk: '#ffffff', bigInk: '#2563EB', head: MONT, body: PLAIN },
  speaking: { paper: DAY, accent: '#111D35', onAccent: '#E7C266', button: '#E7C266', onButton: '#111D35', altBg: '#111D35', altInk: '#E7C266', bigInk: '#8A6A12', head: MONT, body: PLAIN },
}

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
/* Curly apostrophes, and a time that never breaks across two lines. */
const curl = (s: string) =>
  esc(s).replace(/&#39;/g, '&rsquo;').replace(/\n/g, '<br>').replace(/ (AM|PM)( ET)?/g, (_, m: string, z?: string) => `&nbsp;${m}${z ? '&nbsp;ET' : ''}`)

export type Link = { href: string; label: string }
export type Confirmation = {
  look: LookName
  subject: string
  /** The gray line an inbox shows beside the subject. */
  preview: string
  /** Art, 1200 by 1500. `alt` is what people read when pictures are off, so it holds the same words as the art. */
  art: { src: string; alt: string }
  hi: string
  headline: string
  opening: string[]
  button: Link
  /** One quieter link under the button. */
  also?: { before: string; link: Link; after: string }
  /** The one date or number people open the email to find, in the largest type below the art. */
  key: { label: string; big: string; line: string }
  detailsTitle?: string
  details?: [label: string, value: string][]
  photo?: { src: string; alt: string; width: number; height: number }
  /** One question or line in large type on the look's color. */
  feature?: { lead?: string; big: string }
  stepsTitle?: string
  steps?: string[]
  closing: string[]
  fine?: (string | Link)[]
  why: string
  /** Only for mail people signed up to keep getting. A receipt or a booking reply leaves it out. */
  unsubscribe?: string
}

const button = (l: Look, b: Link) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0"><tr><td align="center" bgcolor="${l.button}" style="background-color:${l.button};border-radius:6px;mso-padding-alt:20px 24px"><a href="${esc(b.href)}" style="display:block;padding:20px 24px;font-family:${l.head};font-size:18px;line-height:24px;font-weight:800;color:${l.onButton};text-decoration:none">${curl(b.label)}</a></td></tr></table>`

const inline = (parts: (string | Link)[], SOFT: string) =>
  parts.map((x) => (typeof x === 'string' ? curl(x) : `<a class="ink2" href="${esc(x.href)}" style="color:${SOFT};text-decoration:underline">${curl(x.label)}</a>`)).join('')

const page = (title: string, preview: string, rows: string, w: Paper, night = false) => `<!DOCTYPE html>
<html lang="en" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,date=no,address=no,email=no">
<meta name="color-scheme" content="${night ? 'dark' : 'light dark'}">
<meta name="supported-color-schemes" content="${night ? 'dark' : 'light dark'}">
<title>${curl(title)}</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><style>*{font-family:Arial,sans-serif!important}</style><![endif]-->
<!--[if !mso]><!--><style>
@font-face{font-family:Archivo;font-weight:800;src:url(${SITE}/fonts/archivo-extrabold.woff2) format('woff2')}
@font-face{font-family:Montserrat;font-weight:800;src:url(${SITE}/fonts/montserrat-extrabold.woff2) format('woff2')}
@font-face{font-family:Newsreader;font-weight:400 600;src:url(${SITE}/fonts/newsreader.woff2) format('woff2')}
</style><!--<![endif]-->
<style>
:root{color-scheme:${night ? 'dark' : 'light dark'};supported-color-schemes:${night ? 'dark' : 'light dark'}}
a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important}
@media (min-width:620px){.edge{padding-left:52px!important;padding-right:52px!important}.wrap{padding:28px 0!important}.h1{font-size:40px!important;line-height:44px!important}.big{font-size:40px!important;line-height:45px!important}.key{font-size:76px!important;line-height:80px!important;letter-spacing:-3px!important}}
${night ? '' : `@media (prefers-color-scheme:dark){.page{background-color:#0c0c0c!important}.card{background-color:#191919!important}.ink{color:#f4f1ec!important}.ink2{color:#b3aea7!important}.rule{border-color:#383634!important}.key-speaking{color:#e7c266!important}.key-captainsRoom{color:#6b9cff!important}}`}
</style>
</head>
<body class="page" style="margin:0;padding:0;background-color:${w.page};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${curl(preview)}${'&#847;&zwnj;&nbsp;'.repeat(60)}</div>
<table role="presentation" class="page" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${w.page}" style="background-color:${w.page}">
<tr><td class="wrap" align="center" style="padding:0">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${w.card}" style="max-width:600px;background-color:${w.card}">
${rows}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`

export function build(c: Confirmation, assets = SITE): Mail {
  const l = LOOKS[c.look]
  const { ink: INK, soft: SOFT, rule: RULE } = l.paper
  const src = (path: string) => (/^(https?:|data:)/.test(path) ? path : assets + path)
  const p = (t: string, extra = '') => `<p class="ink" style="margin:0 0 18px;font-family:${l.body};font-size:18px;line-height:28px;color:${INK};${extra}">${curl(t)}</p>`
  const h2 = (t: string) => `<h2 class="ink" style="margin:0 0 6px;font-family:${l.head};font-size:22px;line-height:28px;font-weight:800;color:${INK}">${curl(t)}</h2>`

  const rows: string[] = []
  rows.push(`<tr><td bgcolor="${l.altBg}" style="background-color:${l.altBg};padding:0;font-size:0;line-height:0"><img src="${esc(src(c.art.src))}" width="600" alt="${esc(c.art.alt)}" style="display:block;width:100%;max-width:600px;height:auto;border:0;font-family:${l.head};font-size:44px;line-height:50px;font-weight:800;color:${l.altInk};text-align:left"></td></tr>`)
  rows.push(`<tr><td class="edge" style="padding:38px 26px 8px">
<p class="ink2" style="margin:0 0 8px;font-family:${l.body};font-size:18px;line-height:26px;color:${SOFT}">${curl(c.hi)}</p>
<h1 class="ink h1" style="margin:0 0 20px;font-family:${l.head};font-size:32px;line-height:37px;font-weight:800;letter-spacing:-.5px;color:${INK}">${curl(c.headline)}</h1>
${c.opening.map((t) => p(t)).join('\n')}
</td></tr>
<tr><td class="edge" style="padding:6px 26px 14px">${button(l, c.button)}</td></tr>`)
  if (c.also)
    rows.push(`<tr><td class="edge" align="center" style="padding:0 26px 10px"><p class="ink2" style="margin:0;font-family:${l.body};font-size:16px;line-height:24px;color:${SOFT}">${inline([c.also.before, c.also.link, c.also.after], SOFT)}</p></td></tr>`)
  rows.push(`<tr><td class="edge" style="padding:34px 26px ${c.details?.length ? '26px' : '42px'}">
<p class="ink2" style="margin:0;font-family:${PLAIN};font-size:15px;line-height:22px;color:${SOFT}">${curl(c.key.label)}</p>
<p class="key key-${c.look}" style="margin:2px 0 6px;font-family:${l.head};font-size:52px;line-height:56px;font-weight:800;letter-spacing:-2px;color:${l.bigInk}">${curl(c.key.big)}</p>
<p class="ink" style="margin:0;font-family:${l.head};font-size:20px;line-height:27px;font-weight:800;color:${INK}">${curl(c.key.line)}</p>
</td></tr>`)
  if (c.details?.length)
    rows.push(`<tr><td class="edge" style="padding:0 26px ${c.steps ? 14 : 40}px">
${c.detailsTitle ? `<div style="padding:12px 0 8px">${h2(c.detailsTitle)}</div>` : ''}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${c.details
  .map(
    ([k, v]) => `<tr><td class="rule" style="padding:15px 0 16px;border-top:1px solid ${RULE}"><p class="ink2" style="margin:0 0 2px;font-family:${PLAIN};font-size:14px;line-height:20px;color:${SOFT}">${curl(k)}</p><p class="ink" style="margin:0;font-family:${PLAIN};font-size:18px;line-height:26px;font-weight:700;color:${INK};word-break:break-word">${curl(v)}</p></td></tr>`,
  )
  .join('\n')}
</table>
</td></tr>`)
  if (c.photo)
    rows.push(`<tr><td bgcolor="${l.accent}" style="background-color:${l.accent};padding:0;font-size:0;line-height:0"><img src="${esc(src(c.photo.src))}" width="600" alt="${esc(c.photo.alt)}" style="display:block;width:100%;max-width:600px;height:auto;border:0;font-family:${PLAIN};font-size:16px;line-height:24px;color:${l.onAccent}"></td></tr>`)
  if (c.feature)
    rows.push(`<tr><td class="edge" bgcolor="${l.accent}" style="background-color:${l.accent};padding:44px 26px 48px">
${c.feature.lead ? `<p style="margin:0 0 14px;font-family:${l.body};font-size:18px;line-height:28px;color:${l.onAccent}">${curl(c.feature.lead)}</p>` : ''}
<p class="big" style="margin:0;font-family:${l.head};font-size:34px;line-height:39px;font-weight:800;letter-spacing:-.5px;color:${l.onAccent}">${curl(c.feature.big)}</p>
</td></tr>`)
  if (c.steps)
    rows.push(`<tr><td class="edge" style="padding:26px 26px 4px">
${c.stepsTitle ? h2(c.stepsTitle) : ''}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${c.steps
  .map(
    (s, i) => `<tr><td valign="top" width="40" class="ink" style="padding:14px 0 0;font-family:${l.head};font-size:22px;line-height:28px;font-weight:800;color:${INK}">${i + 1}</td><td valign="top" class="ink" style="padding:14px 0 0;font-family:${l.body};font-size:18px;line-height:28px;color:${INK}">${curl(s)}</td></tr>`,
  )
  .join('\n')}
</table>
</td></tr>`)
  rows.push(`<tr><td class="edge" style="padding:36px 26px 34px">
${c.closing.map((t) => p(t)).join('\n')}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0"><tr>
<td width="72" style="padding:0 16px 0 0"><img src="${esc(src('/images/email/chris.jpg'))}" width="72" height="72" alt="" style="display:block;width:72px;height:72px;border:0;border-radius:36px"></td>
<td><p class="ink" style="margin:0;font-family:${l.head};font-size:20px;line-height:26px;font-weight:800;color:${INK}">Chris</p><p class="ink2" style="margin:0;font-family:${PLAIN};font-size:15px;line-height:21px;color:${SOFT}">Chris Marvel Davis</p></td>
</tr></table>
</td></tr>`)
  const foot: string[] = []
  if (c.fine) foot.push(inline(c.fine, SOFT))
  foot.push(curl(c.why) + (c.unsubscribe ? ` If you don&rsquo;t want any more email from me, <a class="ink2" href="${esc(c.unsubscribe)}" style="color:${SOFT};text-decoration:underline">unsubscribe here</a>.` : ''))
  foot.push(ADDRESS)
  rows.push(`<tr><td class="edge rule" style="padding:22px 26px 40px;border-top:1px solid ${RULE}">
${foot.map((t) => `<p class="ink2" style="margin:0 0 10px;font-family:${PLAIN};font-size:13px;line-height:20px;color:${SOFT}">${t}</p>`).join('\n')}
</td></tr>`)

  const flat = (parts: (string | Link)[]) => parts.map((x) => (typeof x === 'string' ? x : `${x.label} (${x.href})`)).join('')
  const text = [
    `${c.hi}\n\n${c.headline}`,
    ...c.opening,
    `${c.button.label}: ${c.button.href}`,
    c.also ? flat([c.also.before, c.also.link, c.also.after]) : '',
    `${c.key.label}\n${c.key.big}\n${c.key.line}`,
    !c.details ? '' : (c.detailsTitle ? c.detailsTitle + '\n' : '') + c.details.map(([k, v]) => `${k}: ${v}`).join('\n'),
    c.feature ? [c.feature.lead, c.feature.big].filter(Boolean).join('\n\n') : '',
    c.steps ? (c.stepsTitle ? c.stepsTitle + '\n' : '') + c.steps.map((s, i) => `${i + 1}. ${s}`).join('\n') : '',
    ...c.closing,
    'Chris\nChris Marvel Davis',
    c.fine ? flat(c.fine) : '',
    c.why + (c.unsubscribe ? `\nUnsubscribe: ${c.unsubscribe}` : ''),
    ADDRESS,
  ].filter(Boolean).join('\n\n')
  return { subject: c.subject, html: page(c.subject, c.preview, rows.join('\n'), l.paper, l.night), text }
}

/* The short one that goes to the business inbox. Same type and color, no art, and one button to answer the person. */
export function buildAlert(a: { look: LookName; name: string; email: string; did: string; rows: [string, string][]; preview?: string }): Mail {
  const l = LOOKS[a.look]
  const { ink: INK, soft: SOFT, rule: RULE } = DAY
  const who = a.name || 'Someone'
  const line = `${who} ${a.did}`
  const rows = `<tr><td class="edge" bgcolor="${l.accent}" style="background-color:${l.accent};padding:36px 26px 38px"><h1 class="h1" style="margin:0;font-family:${l.head};font-size:32px;line-height:37px;font-weight:800;letter-spacing:-.5px;color:${l.onAccent}">${curl(line)}</h1></td></tr>
<tr><td class="edge" style="padding:14px 26px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${a.rows.map(([k, v], i) => `<tr><td class="rule" style="padding:15px 0 16px;${i ? `border-top:1px solid ${RULE};` : ''}"><p class="ink2" style="margin:0 0 2px;font-family:${PLAIN};font-size:14px;line-height:20px;color:${SOFT}">${curl(k)}</p><p class="ink" style="margin:0;font-family:${PLAIN};font-size:18px;line-height:26px;font-weight:700;color:${INK};word-break:break-word">${curl(v)}</p></td></tr>`).join('\n')}
</table></td></tr>
<tr><td class="edge" style="padding:10px 26px 40px">${button(l, { href: `mailto:${a.email}`, label: 'Write back' })}</td></tr>`
  return {
    subject: line,
    html: page(line, a.preview ?? a.rows.map(([, v]) => v).slice(0, 2).join(', '), rows, DAY),
    text: `${line}\n\n${a.rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nWrite to them: ${a.email}\n`,
  }
}
