// Form entries are saved here. The key is the public one: it can add a row and can't read any.
const DATABASE = {
  url: 'https://avodlhpatcgsziphvznc.supabase.co/rest/v1',
  key: 'sb_publishable_n56QbWtctv1mCQCzqOmTBg_7cE1Nrnp',
}

async function addRow(table: string, row: Record<string, string | null>) {
  const res = await fetch(`${DATABASE.url}/${table}`, {
    method: 'POST',
    headers: { apikey: DATABASE.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  })
  return res.ok
}

const text = (data: FormData, key: string, max: number) => String(data.get(key) ?? '').trim().slice(0, max)

// Captain's Room, "Ask Chris a question".
export async function saveQuestion(data: FormData) {
  if (data.get('botcheck')) return false
  return addRow('captains_room_questions', {
    name: text(data, 'name', 200),
    email: text(data, 'email', 254),
    athlete_age: text(data, 'athlete_age', 10) || null,
    question: text(data, 'message', 5000) || null,
  })
}

// GO NERVOUS, "Tell me when it's out".
export async function saveLaunchSignUp(data: FormData) {
  if (data.get('botcheck')) return false
  return addRow('go_nervous_signups', { name: text(data, 'name', 200), email: text(data, 'email', 254) })
}

// The podcast, "Tell me when it's out".
export async function savePodcastSignUp(data: FormData) {
  if (data.get('botcheck')) return false
  return addRow('podcast_signups', { name: text(data, 'name', 200), email: text(data, 'email', 254) })
}
