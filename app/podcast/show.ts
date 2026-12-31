export const SHOW = 'The Chris Marvel Davis Podcast'
export const LINE = 'Nobody felt ready. They went anyway.'
export const QUESTION = 'What was the moment right before you did the thing you did not feel ready for?'

/* The preview video. While this is null, the page shows no video section at all.
   For a YouTube video, set: { youtube: 'the ID from the YouTube address' }
   For a file in /public, set: { file: '/videos/podcast-preview.mp4', poster: '/images/podcast/poster.jpg' } */
export type PreviewVideo = { youtube: string } | { file: string; poster?: string }
export const previewVideo = null as PreviewVideo | null
