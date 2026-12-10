'use client'

import { useState } from 'react'

const VIDEO_ID = 'AAAURVaEE48'

export default function ReelPlayer({ poster = '/images/gallery-stage.jpg' }: { poster?: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="x-reel-frame">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
          title="Chris Marvel Davis speaker reel"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Play the speaker reel">
          <img src={poster} alt="" loading="lazy" />
          <span className="x-play" aria-hidden="true">
            <i />
            <span>Play the Speaker Reel</span>
          </span>
        </button>
      )}
    </div>
  )
}
