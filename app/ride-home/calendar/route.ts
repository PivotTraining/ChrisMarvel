import { RIDE_HOME } from '../session'

export const dynamic = 'force-static'

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '')

// Calendar file for the thank-you card, so parents get their own reminder.
export function GET() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Chris Marvel Speaks//The Ride Home//EN',
    'BEGIN:VEVENT',
    `UID:ride-home-${stamp(RIDE_HOME.starts)}@chrismarvelspeaks.com`,
    `DTSTAMP:${stamp('2026-12-30T00:00:00Z')}`,
    `DTSTART:${stamp(RIDE_HOME.starts)}`,
    `DTEND:${stamp(RIDE_HOME.ends)}`,
    'SUMMARY:The Ride Home with Chris Marvel Davis',
    `LOCATION:${RIDE_HOME.zoom}`,
    `DESCRIPTION:Free webinar for sports parents. Join on Zoom: ${RIDE_HOME.zoom}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:The Ride Home starts in 30 minutes',
    'TRIGGER:-PT30M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="the-ride-home.ics"',
    },
  })
}
