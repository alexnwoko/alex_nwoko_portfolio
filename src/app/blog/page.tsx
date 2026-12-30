import type { Metadata } from 'next'
import BlogBrowser, { type Card, type Topic } from './BlogBrowser'
import { POSTS_META } from '@/lib/blog-posts-meta'

export const metadata: Metadata = {
  title: { absolute: 'Blog · Disaster Risk Data, Anticipatory Action & Climate Finance — Alex Nwoko' },
  description:
    'Essays on disaster risk reduction, anticipatory action, climate finance, humanitarian data systems, and cash transfer programming. By Alex Nwoko.',
  keywords: [
    'disaster risk reduction',
    'development programmes',
    'humanitarian action',
    'climate risk monitoring',
    'humanitarian data systems',
    'geospatial information management',
    'GIS',
    'cash transfer programming',
    'DELTA Resilience',
    'Sendai Framework',
    'anticipatory action',
    'Alex Nwoko',
  ],
  alternates: { canonical: 'https://alexnwoko.com/blog' },
  openGraph: {
    title: 'My Blog, Alex Nwoko',
    description:
      'A decade at the intersection of disaster risk reduction, development, humanitarian action, climate risk monitoring, data systems, geospatial information management, and cash transfer programming.',
    url: 'https://alexnwoko.com/blog',
    siteName: 'Alex Nwoko Portfolio',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My Blog, Alex Nwoko',
    description:
      'A decade at the intersection of disaster risk reduction, development, humanitarian action, climate risk monitoring, data systems, GIS, and cash transfer programming.',
  },
}
// Hide posts with published: false from the public listing. The data
// remains in POSTS_META so they can be re-published later by flipping the
// flag, no content needs to be rewritten.
const posts = POSTS_META.filter((p) => p.published !== false)

function topicOf(p: (typeof posts)[number]): Topic {
  if (/voice|form-is-already|agentic|geoai/.test(p.slug)) return 'AI, voice and GIS'
  if (/^Climate Analytics/.test(p.pillar)) return 'Climate and disaster risk'
  if (/Cash/.test(p.pillar)) return 'Cash and early action'
  if (/^Data/.test(p.pillar)) return 'Data systems'
  return 'Field and founder notes'
}

const ordered: Card[] = [...posts.filter((p) => p.featured), ...posts.filter((p) => !p.featured)].map((p) => ({
  slug: p.slug, title: p.title, excerpt: p.excerpt, readTime: p.readTime, category: p.category, topic: topicOf(p),
}))

/* Mix topics near the top so the first screen shows the full range */
const cards: Card[] = []
const rest = [...ordered]
while (cards.length < 10 && rest.length) {
  const recent = cards.slice(-3).map((c) => c.topic)
  const i = Math.max(0, rest.findIndex((c) => !recent.includes(c.topic)))
  cards.push(...rest.splice(i, 1))
}
cards.push(...rest)

export default function BlogPage() {
  return (
    <div className="pb-20 pt-28 lg:pt-36">
      <header className="mx-auto mb-9 grid max-w-6xl gap-5 px-6 lg:grid-cols-12 lg:items-end">
        <h1 className="font-serif text-[40px] leading-[44px] text-coffee lg:col-span-7 lg:text-[64px] lg:leading-[66px]">Reflections from my journey</h1>
        <p className="text-lg leading-[28px] text-coffee-light lg:col-span-5">Field notes, technical guides and opinions on disaster risk, humanitarian data, cash transfers and AI.</p>
      </header>
      <BlogBrowser posts={cards} />
    </div>
  )
}
