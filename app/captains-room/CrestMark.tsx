type MarkProps = { size?: number; className?: string; title?: string }

// Captain's Room crest: a shield patch with a stitched edge, the captain's "C",
// and a star for the athlete who steps up.
export function CrestMark({ size = 64, className, title = "Captain's Room crest" }: MarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.16}
      viewBox="0 0 100 116"
      role="img"
      aria-label={title}
    >
      <path d="M50 3 93 15v43c0 27-18 45-43 55C25 103 7 85 7 58V15Z" fill="#10141B" />
      <path d="M50 10 87 20.5V58c0 23.5-15.5 39.5-37 48.5C28.5 97.5 13 81.5 13 58V20.5Z" fill="#D6372A" />
      <path
        d="M50 15.5 82 24.5V58c0 20.5-13.5 34.5-32 42.5C31.5 92.5 18 78.5 18 58V24.5Z"
        fill="none"
        stroke="#F6F1E7"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />
      <path d="M63.4 50.6A19 19 0 1 0 63.4 77.4" fill="none" stroke="#F6F1E7" strokeWidth="11" />
      <path d="M50 20.9 51.9 25.8 57.2 26.2 53.1 29.5 54.5 34.6 50 31.8 45.5 34.6 46.9 29.5 42.8 26.2 48.1 25.8Z" fill="#D4F84A" />
    </svg>
  )
}

type LogoProps = { tone?: 'dark' | 'light'; size?: number; className?: string }

// Full lockup: crest plus stacked wordmark. tone="dark" sits on dark backgrounds.
export default function CrestLogo({ tone = 'dark', size = 64, className }: LogoProps) {
  const ink = tone === 'dark' ? '#FFFFFF' : '#10141B'
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.24 }}>
      <CrestMark size={size} title="" />
      <span style={{ display: 'grid', lineHeight: 0.9 }}>
        <span
          style={{
            fontFamily: "'Bebas Neue', 'Montserrat', sans-serif",
            fontSize: size * 0.62,
            letterSpacing: '.04em',
            color: ink,
          }}
        >
          Captain&rsquo;s
        </span>
        <span
          style={{
            fontFamily: "'Bebas Neue', 'Montserrat', sans-serif",
            fontSize: size * 0.62,
            letterSpacing: '.04em',
            color: '#D6372A',
            display: 'flex',
            alignItems: 'center',
            gap: size * 0.12,
          }}
        >
          Room
          <span aria-hidden="true" style={{ flex: 1, minWidth: size * 0.5, height: 3, background: tone === 'dark' ? '#D4F84A' : '#10141B' }} />
        </span>
      </span>
    </span>
  )
}
