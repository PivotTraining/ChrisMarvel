'use client'
import { useState } from 'react'
import type { PreviewFile } from './show'

/* Shows a still picture and a play button. The video is fetched only after someone presses play,
   so it costs a phone nothing until then. */
export default function PreviewPlayer({ file, poster, captions, title }: PreviewFile & { title: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <video src={file} poster={poster} controls autoPlay playsInline aria-label={title}>
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
      </video>
    )
  }
  return (
    <button type="button" className="pod-play" onClick={() => setPlaying(true)} aria-label={`Play: ${title}`}>
      <img src={poster} alt="" width={1280} height={720} loading="lazy" decoding="async" />
      <span className="pod-play-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="34" height="34"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
      </span>
    </button>
  )
}
