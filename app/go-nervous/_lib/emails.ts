/* The two emails a GO NERVOUS sign-up sets off: the welcome that goes to the
   reader, and the short alert that goes to the business inbox.
   Tables and inline styles on purpose, because that is what mail apps read. */

export const SITE = 'https://chrismarvelspeaks.com'
const ORANGE = '#FE5722'
const INK = '#111111'
const SANS = "Archivo,'Helvetica Neue',Helvetica,Arial,sans-serif"
const SERIF = "Newsreader,Georgia,'Times New Roman',serif"

export type Mail = { subject: string; html: string; text: string }

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

const shell = (title: string, preheader: string, rows: string) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>${title}</title>
<style>
:root{color-scheme:light only}
@media (max-width:480px){.px{padding-left:24px!important;padding-right:24px!important}.q{font-size:31px!important}}
</style>
</head>
<body style="margin:0;padding:0;background:#efece7;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#efece7">
<tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff">
${rows}
</table>
</td></tr>
</table>
</body>
</html>`

const p = (t: string, extra = '') =>
  `<p style="margin:0 0 18px;font-family:${SERIF};font-size:18px;line-height:1.6;color:${INK};${extra}">${t}</p>`

const button = (href: string, label: string, bg: string, color: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 14px"><tr><td style="background:${bg};border-radius:4px"><a href="${href}" style="display:inline-block;padding:16px 28px;font-family:${SANS};font-size:16px;font-weight:700;color:${color};text-decoration:none">${label}</a></td></tr></table>`

export function welcomeEmail(name: string, unsubscribeUrl: string, assets = SITE): Mail {
  const hi = name ? `Hi ${esc(name)},` : 'Hi,'
  const read = `${SITE}/go-nervous/five-to-go`
  const pdf = `${SITE}/files/Five-to-Go.pdf`
  const rows = `
<tr><td style="background:${ORANGE};padding:0"><img src="${assets}/images/go-nervous-book.jpg" width="600" alt="GO NERVOUS: The Lie We Believe About Being Ready, by Chris Marvel Davis" style="display:block;width:100%;height:auto;border:0;font-family:${SANS};font-size:22px;font-weight:700;color:${INK}"></td></tr>
<tr><td class="px" style="padding:36px 44px 12px">
<h1 style="margin:0 0 20px;font-family:${SANS};font-size:28px;line-height:1.2;font-weight:800;color:${INK}">You&rsquo;re on the list</h1>
${p(hi)}
${p('Thank you for signing up. GO NERVOUS comes out on Monday, January 18, and I&rsquo;ll email you the link that day. The Kindle book comes first, and a paperback will follow.')}
${p('I didn&rsquo;t want you to wait until January for something you can use, so here&rsquo;s a short piece from the book called Five to Go. It&rsquo;s five steps you can take in a hallway, a parked car or a locker room, right before the thing you&rsquo;re nervous about. The whole thing takes five minutes or less.')}
${button(read, 'Read Five to Go', INK, '#ffffff')}
${p(`You can also <a href="${pdf}" style="color:${INK};font-weight:600">save the PDF</a>, which has a page to fill in and a one-page short version for your phone.`, 'font-size:17px;')}
</td></tr>
<tr><td class="px" style="padding:16px 44px 30px">
${p('While you&rsquo;ve got it open, think of something you&rsquo;ve been telling people you&rsquo;re getting ready to do, and ask yourself this.', 'margin-bottom:0;')}
</td></tr>
<tr><td class="px" style="background:${ORANGE};padding:38px 44px">
<p class="q" style="margin:0;font-family:${SANS};font-size:36px;line-height:1.12;font-weight:900;color:${INK}">If I weren&rsquo;t nervous, would I know what to do next?</p>
</td></tr>
<tr><td class="px" style="padding:32px 44px 24px">
${p('If something came to mind, reply to this email and tell me what it is. Your reply comes to my inbox.')}
${p('Chris', 'margin-bottom:2px;')}
<p style="margin:0;font-family:${SANS};font-size:14px;line-height:1.5;color:#55504a">Chris Marvel Davis</p>
</td></tr>
<tr><td class="px" style="border-top:1px solid #e2ded8;padding:20px 44px 28px">
<p style="margin:0;font-family:${SANS};font-size:12.5px;line-height:1.6;color:#6b6660">You&rsquo;re getting this because you signed up at <a href="${SITE}/go-nervous" style="color:#6b6660">chrismarvelspeaks.com/go-nervous</a>. If you don&rsquo;t want any more email from me, <a href="${unsubscribeUrl}" style="color:#6b6660">unsubscribe here</a>.<br>Chris Marvel LLC, 165 Jackson Drive, Chagrin Falls, Ohio 44022</p>
</td></tr>`
  const text = `${name ? `Hi ${name},` : 'Hi,'}

Thank you for signing up. GO NERVOUS comes out on Monday, January 18, and I'll email you the link that day. The Kindle book comes first, and a paperback will follow.

I didn't want you to wait until January for something you can use, so here's a short piece from the book called Five to Go. It's five steps you can take in a hallway, a parked car or a locker room, right before the thing you're nervous about. The whole thing takes five minutes or less.

Read Five to Go: ${read}
Save the PDF: ${pdf}

While you've got it open, think of something you've been telling people you're getting ready to do, and ask yourself this.

If I weren't nervous, would I know what to do next?

If something came to mind, reply to this email and tell me what it is. Your reply comes to my inbox.

Chris
Chris Marvel Davis

You're getting this because you signed up at chrismarvelspeaks.com/go-nervous.
Unsubscribe: ${unsubscribeUrl}
Chris Marvel LLC, 165 Jackson Drive, Chagrin Falls, Ohio 44022`
  return {
    subject: 'You’re on the list, and here’s Five to Go',
    html: shell('You’re on the list', 'Five steps for the few minutes before you walk in. GO NERVOUS comes out January 18.', rows),
    text,
  }
}

export function alertEmail(name: string, email: string, when: string, welcomed: boolean, saved: boolean): Mail {
  const who = name || 'Someone'
  const line = (label: string, value: string) =>
    `<tr><td style="padding:12px 0;border-top:1px solid #e2ded8;font-family:${SANS};font-size:14px;color:#6b6660;width:120px;vertical-align:top">${label}</td><td style="padding:12px 0;border-top:1px solid #e2ded8;font-family:${SANS};font-size:16px;color:${INK};word-break:break-word">${value}</td></tr>`
  const sent = welcomed ? 'Sent' : 'Did not go out. Please write to them yourself.'
  const list = saved ? 'Added to the GO NERVOUS list' : 'Not saved to the list. Please add them by hand.'
  const rows = `
<tr><td style="background:${ORANGE};padding:16px 32px;font-family:${SANS};font-size:14px;font-weight:800;color:${INK}">GO NERVOUS sign-up</td></tr>
<tr><td class="px" style="padding:28px 32px 30px">
<h1 style="margin:0 0 20px;font-family:${SANS};font-size:25px;line-height:1.25;font-weight:800;color:${INK}">${esc(who)} signed up</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${line('Email', `<a href="mailto:${esc(email)}" style="color:${INK}">${esc(email)}</a>`)}
${line('When', esc(when))}
${line('Welcome email', sent)}
${line('List', list)}
</table>
</td></tr>`
  return {
    subject: `${who} signed up for GO NERVOUS`,
    html: shell('GO NERVOUS sign-up', `${esc(email)}, ${esc(when)}`, rows),
    text: `${who} signed up for GO NERVOUS\n\nEmail: ${email}\nWhen: ${when}\nWelcome email: ${sent}\nList: ${list}\n`,
  }
}
