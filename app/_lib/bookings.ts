// Booking requests are saved here. The key is the public one: it can add a row and can't read any.
const BOOKINGS = {
  url: 'https://avodlhpatcgsziphvznc.supabase.co/rest/v1/booking_requests',
  key: 'sb_publishable_n56QbWtctv1mCQCzqOmTBg_7cE1Nrnp',
}

// Saves the request to the booking list. This is the record we count on.
export async function saveBooking(data: FormData) {
  const text = (key: string, max: number) => String(data.get(key) ?? '').trim().slice(0, max)
  const res = await fetch(BOOKINGS.url, {
    method: 'POST',
    headers: { apikey: BOOKINGS.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({
      name: text('name', 200),
      email: text('email', 254),
      organization: text('organization', 300) || null,
      phone: text('phone', 60) || null,
      event_type: text('event_type', 80) || null,
      message: text('message', 10000) || null,
    }),
  })
  return res.ok
}

// Also asks the form service to email the request. It can say yes and still not deliver.
export async function emailBooking(data: FormData) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
  })
  const reply = await res.json().catch(() => null)
  return res.ok && Boolean(reply?.success)
}
