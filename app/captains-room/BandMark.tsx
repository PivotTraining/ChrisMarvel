type MarkProps = { size?: number; className?: string; title?: string }

// Captain's Room mark: a captain's armband with the "C" on it.
// size is the band's width; its height is 60% of that.
export function BandMark({ size = 96, className, title = "Captain's Room logo" }: MarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.6}
      viewBox="0 0 120 72"
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <rect width="120" height="72" rx="12" fill="#2563EB" />
      <rect x="10" y="5.7" width="100" height="1.6" fill="#82A6F3" />
      <rect x="10" y="64.7" width="100" height="1.6" fill="#82A6F3" />
      <path d="M74.1 21.9A20 20 0 1 0 74.1 50.1" fill="none" stroke="#FFFFFF" strokeWidth="10" />
    </svg>
  )
}

type LogoProps = { tone?: 'dark' | 'light'; size?: number; className?: string }

// Full logo: armband mark beside a stacked "Captain's Room" wordmark.
// tone="dark" is for dark backgrounds (white letters), "light" for light ones.
export default function BandLogo({ tone = 'dark', size = 96, className }: LogoProps) {
  const h = size * 0.6
  const letters = tone === 'dark' ? '#FFFFFF' : '#0B0D12'
  const word = {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 900,
    fontSize: h * 0.62,
    lineHeight: 0.91,
    letterSpacing: '-.01em',
    textTransform: 'uppercase' as const,
    color: letters,
  }
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: h * 0.2 }}>
      <BandMark size={size} title="" />
      <span style={{ display: 'grid' }}>
        <span style={word}>Captain&rsquo;s</span>
        <span style={word}>Room</span>
      </span>
    </span>
  )
}
