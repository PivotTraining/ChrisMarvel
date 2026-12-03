type Props = { size?: number; className?: string }

// Captain's Room mark: a captain's armband with the "C".
export default function ArmbandMark({ size = 56, className }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.62}
      viewBox="0 0 100 62"
      role="img"
      aria-label="Captain's Room armband mark"
    >
      <rect x="2" y="2" width="96" height="58" rx="10" fill="#C9A84C" />
      <rect x="2" y="12" width="96" height="4" fill="#111d35" opacity=".85" />
      <rect x="2" y="46" width="96" height="4" fill="#111d35" opacity=".85" />
      <path
        d="M61 23.5a12.5 12.5 0 1 0 0 15"
        fill="none"
        stroke="#111d35"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  )
}
