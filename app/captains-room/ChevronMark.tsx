import { Montserrat } from 'next/font/google'

const montserratItalic = Montserrat({ weight: '900', style: 'italic', subsets: ['latin'], display: 'swap' })

type MarkProps = { size?: number; className?: string; title?: string; tone?: 'dark' | 'light' }

// Captain's Room mark: three rank chevrons pointing up, the top one in blue.
// size is the mark's width; its height is 115% of that.
export function ChevronMark({ size = 80, className, title = "Captain's Room logo", tone = 'dark' }: MarkProps) {
  const base = tone === 'dark' ? '#FFFFFF' : '#0B0D12'
  const chevron = (y: number) => `M10 ${y + 30} 50 ${y} 90 ${y + 30}v14L50 ${y + 14} 10 ${y + 44}Z`
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.15}
      viewBox="10 6 80 92"
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      <path d={chevron(6)} fill="#2563EB" />
      <path d={chevron(30)} fill={base} />
      <path d={chevron(54)} fill={base} />
    </svg>
  )
}

type LogoProps = { tone?: 'dark' | 'light'; size?: number; className?: string }

// Full logo, centered: chevrons on top, "Captain's Room" stacked beneath in slanted capitals.
// tone="dark" is for dark backgrounds (white), "light" for light ones (black).
export default function ChevronLogo({ tone = 'dark', size = 80, className }: LogoProps) {
  return (
    <span
      className={className}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.2, textAlign: 'center' }}
    >
      <ChevronMark size={size} tone={tone} title="" />
      <span
        className={montserratItalic.className}
        style={{
          display: 'grid',
          fontSize: size * 0.5,
          lineHeight: 0.98,
          letterSpacing: '-.01em',
          textTransform: 'uppercase',
          color: tone === 'dark' ? '#FFFFFF' : '#0B0D12',
        }}
      >
        <span>Captain&rsquo;s</span>
        <span>Room</span>
      </span>
    </span>
  )
}
