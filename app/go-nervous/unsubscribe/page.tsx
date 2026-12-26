import type { Metadata } from 'next'
import '../../globals.css'
import '../go-nervous.css'
import '../reader.css'
import Leave from './Leave'

export const metadata: Metadata = { title: { absolute: 'Unsubscribe from GO NERVOUS email' }, robots: { index: false, follow: false } }

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ c?: string; s?: string }> }) {
  const { c = '', s = '' } = await searchParams
  return (
    <main className="gn-page gr-plain">
      <div className="gn-wrap gn-narrow">
        <h1>Unsubscribe</h1>
        <Leave c={c} s={s} />
      </div>
    </main>
  )
}
