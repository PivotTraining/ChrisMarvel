import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://chrismarvelspeaks.com'),
  title: {
    default: 'Chris Marvel Davis | Keynote Speaker, Author & Human Performance Strategist',
    template: '%s | Chris Marvel Speaks',
  },
  description:
    'Chris Marvel Davis brings psychology, storytelling, and professional athlete coaching experience to personal development, leadership, resilience, and human performance. Book Chris for keynotes and workshops.',
  keywords: [
    'Chris Marvel',
    'Chris Marvel speaker',
    'Chris Marvel keynote',
    'book Chris Marvel',
    'performance strategist',
    'motivational keynote speaker',
    'human performance strategist',
    'personal development speaker',
    'The Pink Lemon',
    'professional athlete personal development coach',
    'keynote speaker',
    'corporate keynote speaker',
    'performance speaker',
    'engagement speaker',
    'workforce performance',
    'student performance speaker',
    'student assembly speaker',
    'leadership keynote speaker',
    'keynote speaker Atlanta',
    'keynote speaker Cleveland',
    'keynote speaker Ohio',
    'keynote speaker Georgia',
    'hire keynote speaker',
    'book performance speaker',
    'employee engagement speaker',
    'school performance speaker',
    'K-12 keynote speaker',
    'university keynote speaker',
    'student success speaker',
    'professional athlete coaching',
    'The What If Effect',
    'Pivot Training and Development',
    'burnout speaker',
    'resilience speaker',
    'emotional regulation speaker',
    'psychology keynote speaker',
    'professional development speaker',
    'HBCU speaker',
    'education keynote speaker',
    'performance under pressure',
    'disengagement speaker',
    'behavioral science speaker',
  ],
  authors: [{ name: 'Christopher "Chris Marvel" Davis', url: 'https://chrismarvelspeaks.com' }],
  creator: 'Chris Marvel Davis',
  publisher: 'Pivot Training & Development',
  category: 'Professional Speaker',
  classification: 'Keynote Speaker, Author, Human Performance and Personal Development',
  alternates: {
    canonical: 'https://chrismarvelspeaks.com',
  },
  openGraph: {
    title: 'Chris Marvel Davis — Keynote Speaker, Author & Human Performance Strategist',
    description:
      'You are not finished becoming. Chris Marvel Davis explores the psychology of personal development, leadership, adversity, and excellence.',
    type: 'website',
    locale: 'en_US',
    url: 'https://chrismarvelspeaks.com',
    siteName: 'Chris Marvel Speaks',
    images: [
      {
        url: '/images/og-card.jpg',
        width: 1200,
        height: 630,
        alt: 'Chris Marvel Davis — Keynote Speaker, Author and Human Performance Strategist',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chris Marvel Davis — Keynote Speaker, Author & Human Performance Strategist',
    description:
      'Where you are does not have to determine who you become. Explore keynote speaking, leadership, and human performance with Chris Marvel Davis.',
    images: ['/images/og-card.jpg'],
    creator: '@chrismarvel',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  other: {
    'geo.region': 'US-GA',
    'geo.placename': 'Atlanta',
    'geo.position': '33.9519;-84.0709',
    'ICBM': '33.9519, -84.0709',
    'rating': 'general',
    'revisit-after': '7 days',
    'format-detection': 'telephone=yes',
  },
}

/* ===== STRUCTURED DATA — PERSON ===== */
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://chrismarvelspeaks.com/#person',
  name: 'Chris Marvel Davis',
  alternateName: ['Chris Marvel', 'Christopher Davis', 'Christopher "Chris Marvel" Davis'],
  givenName: 'Christopher',
  familyName: 'Davis',
  additionalName: 'Chris Marvel',
  jobTitle: 'Keynote Speaker, Author & Human Performance Strategist',
  description:
    'Chris Marvel Davis is a keynote speaker, author, and human performance strategist with a master’s degree in psychology and experience in personal development coaching for professional athletes, corporate programs, and education.',
  url: 'https://chrismarvelspeaks.com',
  mainEntityOfPage: 'https://chrismarvelspeaks.com/about',
  image: 'https://chrismarvelspeaks.com/images/hero-headshot.jpg',
  email: 'booking@chrismarvelspeaks.com',
  address: [
    { '@type': 'PostalAddress', addressLocality: 'Cleveland', addressRegion: 'OH', addressCountry: 'US' },
    { '@type': 'PostalAddress', addressLocality: 'Atlanta', addressRegion: 'GA', addressCountry: 'US' },
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Walden University' },
  hasCredential: [
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Master of Science in Psychology' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Bachelor of Science in Psychology' },
    { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certificate', name: 'Certified Life Coach' },
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Pivot Training & Development',
    url: 'https://pivottraining.us',
    description: 'Performance development company helping corporate clients, school districts, universities, and nonprofits increase engagement and drive measurable outcomes.',
  },
  knowsAbout: [
    'Performance Strategy',
    'Personal Development',
    'Identity and Human Potential',
    'Resilience and Adversity',
    'Behavioral Science',
    'Psychology',
    'Keynote Speaking',
    'Workforce Performance',
    'Student Performance',
    'Emotional Regulation',
    'Engagement Strategy',
    'Leadership Development',
    'Organizational Culture',
    'Burnout Prevention',
    'Team Performance',
    'Employee Engagement',
    'Decision-Making Under Pressure',
  ],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Keynote Speaker, Author & Human Performance Strategist',
    description: 'Keynote speaker and human performance strategist applying psychology and storytelling to personal development, leadership, and performance.',
    occupationLocation: { '@type': 'Country', name: 'United States' },
    skills: 'Keynote Speaking, Workshop Facilitation, Corporate Training, Performance Development, Student Assemblies',
  },
  sameAs: [
    'https://www.linkedin.com/in/chrismarvel',
    'https://www.instagram.com/chrismarvel/',
    'https://www.goodreads.com/author/show/14684440.Chris_Marvel',
    'https://books.apple.com/us/author/chris-marvel/id1062992500',
  ],
}

/* ===== STRUCTURED DATA — WEBSITE ===== */
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://chrismarvelspeaks.com/#website',
  url: 'https://chrismarvelspeaks.com',
  name: 'Chris Marvel Speaks',
  description: 'Official website of Chris Marvel Davis, keynote speaker, author, and human performance strategist',
  publisher: { '@id': 'https://chrismarvelspeaks.com/#person' },
  inLanguage: 'en-US',
}

/* ===== STRUCTURED DATA — PROFESSIONAL SERVICE ===== */
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://chrismarvelspeaks.com/#service',
  name: 'Chris Marvel — Performance Strategy & Keynote Speaking',
  description: 'Keynote speaking and workshops on personal development, leadership, adversity, and human performance for corporate, athletic, educational, and community audiences.',
  url: 'https://chrismarvelspeaks.com',
  email: 'booking@chrismarvelspeaks.com',
  image: 'https://chrismarvelspeaks.com/images/hero-headshot.jpg',
  areaServed: { '@type': 'Country', name: 'United States' },
  provider: { '@id': 'https://chrismarvelspeaks.com/#person' },
  serviceType: ['Keynote Speaking', 'Corporate Workshop', 'Performance Development Training', 'K-12 Professional Development', 'University Student Success Programs'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Speaking & Performance Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Corporate Keynote', description: '60-minute keynote on engagement, performance under pressure, and execution strategy for corporate audiences' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Half-Day Workshop', description: 'Interactive half-day workshop on emotional regulation, engagement, and team performance' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Full-Day Training', description: 'Comprehensive full-day immersive training, shaped to the room before he arrives' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Multi-Session Program', description: 'Extended multi-session performance development program for lasting organizational transformation' },
      },
    ],
  },
  address: [
    { '@type': 'PostalAddress', addressLocality: 'Cleveland', addressRegion: 'OH', addressCountry: 'US' },
    { '@type': 'PostalAddress', addressLocality: 'Atlanta', addressRegion: 'GA', addressCountry: 'US' },
  ],
}

/* ===== STRUCTURED DATA — FAQ ===== */
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does Chris Marvel speak about?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chris speaks about personal development, leadership, adversity, identity, and human performance. Signature keynotes include "The Pink Lemon," "Pressure Is a Privilege," "The Invisible Injury," "The What If Effect," and "The Psychology of the Pivot," alongside programs for students and athletes.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does it cost to book Chris Marvel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Speaking fees are quoted according to event format, audience, location, and customization. Corporate, athletic, education, and nonprofit engagements are considered separately. Contact booking@chrismarvelspeaks.com for a tailored proposal.',
      },
    },
    {
      '@type': 'Question',
      name: 'What can audiences expect from a Chris Marvel keynote?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chris combines the energy of motivational speaking with psychology, personal stories, and practical application. Every engagement starts with understanding the audience and the circumstances they face, so people leave with ideas they can put to work after the event.',
      },
    },
    {
      '@type': 'Question',
      name: 'What makes Chris Marvel different from other speakers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chris brings together academic training in psychology, personal development coaching for professional athletes, authorship, and experience in corporate and educational environments. His focus is on the development of the person behind the performance.',
      },
    },
    {
      '@type': 'Question',
      name: 'What types of events does Chris speak at?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chris speaks at corporate conferences, leadership summits, K-12 school district training, university student success programs, HBCU events, nonprofit galas, team retreats, and industry conventions. He offers 60-minute keynotes, half-day workshops, full-day training, and multi-session programs.',
      },
    },
    {
      '@type': 'Question',
      name: 'What organizations has Chris Marvel worked with?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chris has worked with Johnson & Johnson, Cleveland Metropolitan School District, Clark County Schools, Head Start, and has provided personal development coaching to professional athletes including Lamar Odom, Terrell Owens, and Ted Ginn Jr.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Chris Marvel based and does he travel?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chris Marvel is headquartered in Cleveland, Ohio and Atlanta, Georgia, and is available for speaking engagements nationwide. Virtual and hybrid options are also available.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I book Chris Marvel for my event?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Visit chrismarvelspeaks.com and fill out the booking inquiry form or email booking@chrismarvelspeaks.com. Provide your event date, audience size, and goals for a tailored proposal. You can also request a 15-minute introductory call and keynote preview with Chris.',
      },
    },
  ],
}

/* ===== STRUCTURED DATA — REVIEWS / TESTIMONIALS ===== */
const reviewSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://chrismarvelspeaks.com/#person',
  name: 'Chris Marvel Davis',
  review: [
    {
      '@type': 'Review',
      author: { '@type': 'Organization', name: 'Johnson & Johnson' },
      reviewBody: 'Chris doesn\'t just inspire — he installs systems. Our leadership team walked away with actionable strategies they started implementing the same week. Engagement scores improved within the quarter.',
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Organization', name: 'Cleveland Metropolitan School District' },
      reviewBody: 'The way Chris reframed performance for our educators was a game-changer. Our teachers finally had a system for managing pressure. Absenteeism dropped and classroom engagement went up within one semester.',
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
    },
    {
      '@type': 'Review',
      author: { '@type': 'Organization', name: 'Clark County School District' },
      reviewBody: 'We brought Chris in for our annual staff development day and the feedback was overwhelming. Staff rated his session the highest of any professional development we\'ve offered in five years.',
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
    },
  ],
}

/* ===== STRUCTURED DATA — BOOK ===== */
const bookSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Book',
      '@id': 'https://chrismarvelspeaks.com/book/what-if-effect#book',
      name: 'The What If Effect',
      alternativeHeadline: 'Twelve Questions That Will Change Your Life',
      author: { '@id': 'https://chrismarvelspeaks.com/#person' },
      description: 'Twelve questions that will change your life, drawn from a decade of practice. A psychology-backed playbook for turning doubt into direction.',
      genre: 'Self-Help / Psychology / Performance',
      inLanguage: 'en',
      url: 'https://chrismarvelspeaks.com/book/what-if-effect',
      sameAs: ['https://books.apple.com/us/book/the-what-if-effect/id6766121201'],
    },
    {
      '@type': 'Book',
      '@id': 'https://chrismarvelspeaks.com/pinklemon#book',
      name: 'The Pink Lemon',
      author: { '@id': 'https://chrismarvelspeaks.com/#person' },
      datePublished: '2026-12-30',
      inLanguage: 'en',
      url: 'https://chrismarvelspeaks.com/pinklemon',
    },
    {
      '@type': 'Book',
      '@id': 'https://chrismarvelspeaks.com/book/love-laws#book',
      name: 'Love Laws: The Rules of Love & Relationships in the 21st Century',
      author: { '@id': 'https://chrismarvelspeaks.com/#person' },
      datePublished: '2015',
      inLanguage: 'en',
      url: 'https://chrismarvelspeaks.com/book/love-laws',
    },
  ],
}

/* ===== STRUCTURED DATA — BREADCRUMBS ===== */
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://chrismarvelspeaks.com' },
    { '@type': 'ListItem', position: 2, name: 'About Chris Marvel', item: 'https://chrismarvelspeaks.com/#about' },
    { '@type': 'ListItem', position: 3, name: 'The Standard', item: 'https://chrismarvelspeaks.com/#standard' },
    { '@type': 'ListItem', position: 4, name: 'Keynote Topics', item: 'https://chrismarvelspeaks.com/#keynotes' },
    { '@type': 'ListItem', position: 5, name: 'Speaker Reel', item: 'https://chrismarvelspeaks.com/#reel' },
    { '@type': 'ListItem', position: 6, name: 'The What If Effect Book', item: 'https://chrismarvelspeaks.com/#book' },
    { '@type': 'ListItem', position: 7, name: 'Testimonials', item: 'https://chrismarvelspeaks.com/#testimonials' },
    { '@type': 'ListItem', position: 8, name: 'Book Chris to Speak', item: 'https://chrismarvelspeaks.com/#contact' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Structured Data — Person */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        {/* Structured Data — Website */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        {/* Structured Data — Professional Service */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
        {/* Structured Data — FAQ */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        {/* Structured Data — Reviews */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
        {/* Structured Data — Book */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }} />
        {/* Structured Data — Breadcrumbs */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
