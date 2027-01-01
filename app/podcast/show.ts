export const SHOW = 'The Chris Marvel Davis Podcast'
export const LINE = 'Nobody felt ready. They went anyway.'
export const QUESTION = 'What was the moment right before you did the thing you did not feel ready for?'

/* The preview video. While this is null, the page shows no video section at all.
   For a YouTube video, set: { youtube: 'the ID from the YouTube address' }
   For a file in /public, set file and poster, plus captions (a .vtt file) and a description of what the
   video shows for people who can't see it. */
export type PreviewFile = { file: string; poster: string; captions?: string; description?: string }
export type PreviewVideo = { youtube: string } | PreviewFile
export const previewVideo = {
  file: '/videos/podcast-preview.mp4',
  poster: '/images/podcast/preview-still.webp',
  description:
    'Dark, gold-lit pictures: a man’s clasped hands and watch, his shape in a hat with light behind him, him holding a microphone in a dim ballroom, then quick close-ups. Words read “There’s a moment nobody talks about, right before you go.” A slit of light opens on his eyes while the words ask, “Are you ready?” and answer, “Nobody ever is.” The screen turns gold and Chris leans back yelling, both fists up: “Go anyway.” The last screen reads “The Chris Marvel Davis Podcast, coming soon” and “Subscribe for episode one.”',
} as PreviewVideo | null
