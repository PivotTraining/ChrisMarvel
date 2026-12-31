import { SHOW } from './show'

/* The show cover in layers, so it sits straight on the gold page with no edges.
   The three names come out of his mouth when the page opens. */
export default function PodcastArt({ eager = false }: { eager?: boolean }) {
  const loading = eager ? 'eager' : 'lazy'
  return (
    <span className="pod-art" role="img" aria-label={`${SHOW}. Chris yells upward, and his name comes out of his mouth in big letters.`}>
      <img src="/images/podcast/the-podcast.svg" alt="" width={1500} height={1500} loading={loading} />
      <img src="/images/podcast/davis.svg" alt="" width={1500} height={1500} loading={loading} className="pod-word pod-w1" />
      <img src="/images/podcast/marvel.svg" alt="" width={1500} height={1500} loading={loading} className="pod-word pod-w2" />
      <img src="/images/podcast/chris.svg" alt="" width={1500} height={1500} loading={loading} className="pod-word pod-w3" />
      <img src="/images/podcast/chris.webp" alt="" width={1500} height={1500} loading={loading} />
    </span>
  )
}
