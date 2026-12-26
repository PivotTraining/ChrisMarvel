/* Every confirmation email, in his words. Each function takes what the form or the checkout knows and returns
   a finished email. Nothing here sends anything. */
import { build, buildAlert, REPLY, SITE, type Mail } from './template'

const hi = (name: string, rest = '') => (name ? `Hi ${name}${rest}` : 'Hi') + ','
const ART = '/images/email'
const shorten = (s: string) => (s.length > 400 ? s.slice(0, 400).replace(/\s+\S*$/, '') + '…' : s)
const sent = (ok: boolean) => (ok ? 'Sent' : 'Did not go out. Please write to them yourself.')
const filled = (rows: [string, string][]) => rows.filter(([, v]) => v)

/** Someone asked to hear when GO NERVOUS comes out. */
export function goNervousSignup(d: { name: string; unsubscribe: string }, assets?: string): Mail {
  return build(
    {
      look: 'goNervous',
      subject: 'You’re on the list, and here’s Five to Go',
      preview: 'Five steps for the few minutes before you walk in. GO NERVOUS comes out January 18.',
      art: { src: `${ART}/go-nervous-list.jpg`, alt: 'You’re on the list' },
      hi: hi(d.name),
      headline: 'Thank you for signing up. I have something for you to read today.',
      opening: [
        'It’s a short piece from the book called Five to Go. It’s five steps you can take in a hallway, a parked car or a locker room, right before the thing you’re nervous about. The whole thing takes five minutes or less.',
      ],
      button: { href: `${SITE}/go-nervous/five-to-go`, label: 'Read Five to Go' },
      also: { before: 'You can also ', link: { href: `${SITE}/files/Five-to-Go.pdf`, label: 'save the PDF' }, after: '.' },
      key: { label: 'GO NERVOUS comes out', big: 'January 18', line: 'I’ll email you the link that day. The Kindle book comes first, and a paperback will follow.' },
      feature: {
        lead: 'Think of something you’ve been telling people you’re getting ready to do, and ask yourself this.',
        big: 'If I weren’t nervous, would I know what to do next?',
      },
      closing: ['If something came to mind, reply to this email and tell me what it is. Your reply comes to my inbox.'],
      why: 'You’re getting this because you signed up at chrismarvelspeaks.com/go-nervous.',
      unsubscribe: d.unsubscribe,
    },
    assets,
  )
}

/** A parent paid for a seat in Captain's Room. `nextPayment` is 45 days after the first one. */
export function captainsRoomSeat(d: { name: string; athlete: string; group: string; paid: string; nextPayment: string }, assets?: string): Mail {
  return build(
    {
      look: 'captainsRoom',
      subject: `${d.athlete}’s seat in Captain’s Room is saved`,
      preview: 'The first session is Monday, January 11. Parents meet the night before.',
      art: { src: `${ART}/captains-room-seat.jpg`, alt: 'Seat saved' },
      hi: hi(d.name),
      headline: `${d.athlete} has a seat in Captain’s Room.`,
      opening: [
        'Thank you for trusting me with your athlete. Within one business day I’ll send you the consent form and the Zoom link. Everything else you need is below.',
      ],
      button: { href: `${SITE}/files/captains-room-winter-2027.ics`, label: 'Add the dates to my calendar' },
      key: { label: 'First session', big: 'January 11', line: 'Monday, 7:00 to 8:00 PM ET on Zoom' },
      details: [
        ['Parent kickoff on Zoom', 'Sunday, January 10, 7:00 to 7:45 PM ET'],
        ...(d.group ? [['Group', d.group] as [string, string]] : []),
        ['After the first session', 'Every Monday at 7:00 PM ET through March 1'],
        ['Paid today', d.paid],
        ['Next payment', `$97 on ${d.nextPayment}, then $97 every month until you cancel`],
      ],
      stepsTitle: 'Before January 11',
      steps: [
        'Fill out the consent form when it comes.',
        'Join me for the parent kickoff on Sunday night.',
        `Set ${d.athlete} up with Zoom on a laptop or tablet, in a quiet room, with the camera on.`,
      ],
      closing: ['If you have a question before we start, reply to this email.'],
      fine: [
        'You can cancel any time on ',
        { href: 'https://billing.stripe.com/p/login/14kdTF2qy4JQcec3cc', label: 'your plan page' },
        '. If you’re not satisfied after the first session, tell us before January 18 and we’ll refund your first $97 in full.',
      ],
      why: 'You’re getting this because you enrolled an athlete at chrismarvelspeaks.com/captains-room.',
    },
    assets,
  )
}

/** A parent used "Ask a question first" on the Captain's Room page. */
export function captainsRoomQuestion(d: { name: string; question: string }, assets?: string): Mail {
  return build(
    {
      look: 'captainsRoom',
      subject: 'We got your question about Captain’s Room',
      preview: 'Chris will email you back with an answer.',
      art: { src: `${ART}/captains-room-question.jpg`, alt: 'Got your question' },
      hi: hi(d.name),
      headline: 'Thank you for asking about Captain’s Room.',
      opening: ['I’ll email you back with an answer. If there’s more you want to know, reply here and it’ll come to the same place.'],
      button: { href: `${SITE}/captains-room#weeks`, label: 'See the 8 weeks' },
      key: { label: 'First session', big: 'January 11', line: 'Monday, 7:00 PM ET on Zoom' },
      details: [
        ...(d.question ? [['Your question', shorten(d.question)] as [string, string]] : []),
        ['Who it’s for', 'Athletes ages 10 to 18, boys and girls, any sport'],
        ['Price', '$97 a month for the first 20 families'],
      ],
      closing: ['Asking doesn’t hold a seat, so if you already know you want one, you can enroll on the same page.'],
      why: 'You’re getting this because you sent a question from chrismarvelspeaks.com/captains-room.',
    },
    assets,
  )
}

/** Someone filled out the speaking form on the homepage. */
export function speakingInquiry(d: { name: string; organization: string; eventType: string; message: string }, assets?: string): Mail {
  return build(
    {
      look: 'speaking',
      subject: 'We got your note about your event',
      preview: 'Jazmine will write to you within 48 hours.',
      art: { src: `${ART}/speaking-note.jpg`, alt: 'We got your note' },
      hi: hi(d.name),
      headline: 'Thank you for thinking of me for your event.',
      opening: [
        'If you haven’t told us the date, the city and how many people will be there, reply to this email with those and we can get started sooner.',
      ],
      button: { href: 'https://youtu.be/9xYaJ-BwUaI', label: 'Watch the speaker reel' },
      key: { label: 'Jazmine will write to you within', big: '48 hours', line: 'If it’s been longer than that, reply to this email.' },
      detailsTitle: 'What you sent us',
      details: filled([
        ['Organization', d.organization],
        ['Event', d.eventType],
        ['Your note', shorten(d.message)],
      ]),
      photo: { src: `${ART}/on-stage.jpg`, alt: 'Chris speaking to a full ballroom', width: 1200, height: 800 },
      closing: ['If any of that is wrong, reply and we’ll fix it. I’m looking forward to hearing about your event.'],
      why: 'You’re getting this because you filled out the speaking form at chrismarvelspeaks.com.',
    },
    assets,
  )
}

/** Someone signed up for a live session. The art names the day, so each event gets its own picture. */
export function eventSignup(
  d: { name: string; title: string; subjectWhen: string; about: string; date: string; starts: string; length: string; where: string; cost: string; join: string; calendar: string; art: { src: string; alt: string }; question?: { lead: string; big: string }; closing: string; page: string },
  assets?: string,
): Mail {
  return build(
    {
      look: 'captainsRoom',
      subject: `You’re signed up for ${d.title}, ${d.subjectWhen}`,
      preview: `${d.date}, ${d.starts}, on ${d.where}. Your link is inside.`,
      art: d.art,
      hi: hi(d.name),
      headline: `You’re signed up for ${d.title}.`,
      opening: [d.about],
      button: { href: d.join, label: `Join on ${d.where}` },
      also: { before: 'This link is yours, so keep this email. ', link: { href: d.calendar, label: 'Add it to your calendar' }, after: '.' },
      key: { label: d.date, big: d.starts, line: `${d.length} on ${d.where}. ${d.cost}` },
      feature: d.question,
      closing: [d.closing],
      why: `You’re getting this because you signed up for ${d.title} at ${d.page}.`,
    },
    assets,
  )
}

/* What lands in the booking@ inbox when a form or a payment comes in. */
export const alertGoNervous = (d: { name: string; email: string; when: string; emailed: boolean; saved: boolean }) =>
  buildAlert({
    look: 'goNervous', name: d.name, email: d.email, did: 'signed up for GO NERVOUS',
    rows: [['Email', d.email], ['When', d.when], ['Welcome email', sent(d.emailed)], ['List', d.saved ? 'Added to the GO NERVOUS list' : 'Not saved to the list. Please add them by hand.']],
  })

export const alertSpeaking = (d: { name: string; email: string; phone: string; organization: string; eventType: string; message: string; when: string; emailed: boolean }) =>
  buildAlert({
    look: 'speaking', name: d.name, email: d.email, did: 'wants you to speak',
    rows: filled([['Organization', d.organization], ['Event', d.eventType], ['Their note', d.message], ['Email', d.email], ['Phone', d.phone], ['When', d.when], ['Confirmation email', sent(d.emailed)]]),
  })

export const alertCaptainsRoomQuestion = (d: { name: string; email: string; question: string; age: string; when: string; emailed: boolean }) =>
  buildAlert({
    look: 'captainsRoom', name: d.name, email: d.email, did: 'has a question about Captain’s Room',
    rows: filled([['Their question', d.question], ['Email', d.email], ['Athlete’s age', d.age], ['When', d.when], ['Confirmation email', sent(d.emailed)]]),
  })

export const alertCaptainsRoomSeat = (d: { name: string; email: string; phone: string; athlete: string; group: string; paid: string; when: string; emailed: boolean }) =>
  buildAlert({
    look: 'captainsRoom', name: d.name, email: d.email, did: 'enrolled in Captain’s Room',
    rows: filled([['Athlete', d.athlete], ['Group', d.group], ['Paid', d.paid], ['Email', d.email], ['Phone', d.phone], ['When', d.when], ['Send within one business day', 'The consent form and the Zoom link'], ['Confirmation email', sent(d.emailed)]]),
  })

/* Made-up people, used only on the preview. */
export const SAMPLES: Record<string, (assets?: string) => Mail> = {
  'go-nervous': (a) => goNervousSignup({ name: 'Maria', unsubscribe: `mailto:${REPLY}?subject=Unsubscribe` }, a),
  'captains-room': (a) => captainsRoomSeat({ name: 'Maria', athlete: 'Jordan', group: 'Ages 14 to 18', paid: '$97', nextPayment: 'February 9' }, a),
  speaking: (a) =>
    speakingInquiry({ name: 'Dana', organization: 'Sample State University', eventType: 'Conference Speaker', message: 'We have a two-day staff conference in April, about 300 people, and we need an opening keynote.' }, a),
  event: (a) =>
    eventSignup({
      name: 'Maria', title: 'The Ride Home', subjectWhen: 'Monday at 7 PM ET',
      about: 'We’re going to talk about the car ride after a game, and what your kid hears when you start talking. You’ll leave with three questions you can use the next time they get in the car.',
      date: 'Monday, December 28', starts: '7:00 PM ET', length: '45 minutes', where: 'Zoom', cost: 'It’s free.',
      join: 'https://zoom.us/', calendar: `${SITE}/files/the-ride-home-dec-28.ics`,
      art: { src: `${ART}/event-monday.jpg`, alt: 'See you Monday' },
      question: { lead: 'Bring your answer to this one. I’m going to ask you to put it in the chat.', big: 'What’s the first thing you say when your kid gets in the car?' },
      closing: 'If something comes up and you can’t make it, reply and let me know.', page: 'chrismarvelspeaks.com',
    }, a),
  question: (a) => captainsRoomQuestion({ name: 'Maria', question: 'My son plays travel ball on some Mondays. What happens if he misses a week?' }, a),
  alert: () => alertGoNervous({ name: 'Maria Sample', email: 'maria@example.com', when: 'Saturday, December 26, 6:40 PM ET', emailed: true, saved: true }),
  'alert-speaking': () => alertSpeaking({ name: 'Dana Sample', email: 'dana@example.com', phone: '', organization: 'Sample State University', eventType: 'Conference Speaker', message: 'We have a two-day staff conference in April, about 300 people, and we need an opening keynote.', when: 'Saturday, December 26, 6:40 PM ET', emailed: true }),
  'alert-question': () => alertCaptainsRoomQuestion({ name: 'Maria Sample', email: 'maria@example.com', question: 'My son plays travel ball on some Mondays. What happens if he misses a week?', age: '14', when: 'Saturday, December 26, 6:40 PM ET', emailed: true }),
  'alert-seat': () => alertCaptainsRoomSeat({ name: 'Maria Sample', email: 'maria@example.com', phone: '', athlete: 'Jordan Sample', group: 'Ages 14 to 18', paid: '$97', when: 'Saturday, December 26, 6:40 PM ET', emailed: true }),
}
