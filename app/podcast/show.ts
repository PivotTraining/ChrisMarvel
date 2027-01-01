export const SHOW = 'The Chris Marvel Davis Podcast'
export const LINE = 'Nobody felt ready. They went anyway.'
export const QUESTION = 'What was the moment right before you did the thing you did not feel ready for?'

/* The preview video. While this is null, the page shows no video section at all.
   For a YouTube video, set: { youtube: 'the ID from the YouTube address' }
   For a file in /public, set file and poster, plus captions (a .vtt file) and a description of what the
   video shows for people who can't see it. */
export type PreviewFile = { file: string; poster: string; captions?: string; description?: string }
export type PreviewVideo = { youtube: string } | PreviewFile
export const previewVideo = null as PreviewVideo | null
