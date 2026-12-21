export default function RoomLogo({ width }: { width: number }) {
  return (
    <img
      src="/images/captains-room-wordmark.webp"
      alt="Captain’s Room"
      width={606}
      height={128}
      style={{ display: 'block', width, maxWidth: '100%', height: 'auto', marginInline: 'auto' }}
    />
  )
}
