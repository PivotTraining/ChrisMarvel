import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://chrismarvelspeaks.com'
  const lastMod = new Date()

  return [
    { url: baseUrl, lastModified: lastMod, changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/corporate`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.98 },
    { url: `${baseUrl}/education`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/sports`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/media`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/youth-athlete-leadership`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/captains-room`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/book`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${baseUrl}/pinklemon`, lastModified: lastMod, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/book/love-laws`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/book/what-if-effect`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/on-camera`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/on-camera/field-kit`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/on-camera/script-vault`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${baseUrl}/on-camera/lab`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${baseUrl}/#about`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/#standard`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/#keynotes`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/#faq`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/#contact`, lastModified: lastMod, changeFrequency: 'monthly', priority: 0.9 },
  ]
}
