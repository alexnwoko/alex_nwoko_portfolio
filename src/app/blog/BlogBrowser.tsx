'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { blogImage } from '@/lib/blog-images'

export type Card = { slug: string; title: string; excerpt: string; readTime: string; category: string; topic: Topic }
export type Topic = 'Climate and disaster risk' | 'Data systems' | 'Cash and early action' | 'AI, voice and GIS' | 'Field and founder notes'

const TOPICS: Record<Topic, { bg: string; ink: string }> = {
  'Climate and disaster risk': { bg: '#7A3A17', ink: '#F2B98C' },
  'Data systems': { bg: '#3D2B1F', ink: '#D4B79A' },
  'Cash and early action': { bg: '#5E241C', ink: '#F0A898' },
  'AI, voice and GIS': { bg: '#0B4F6C', ink: '#8FD3EE' },
  'Field and founder notes': { bg: '#4C2C5E', ink: '#D0AEE3' },
}

/** Each topic has its own cover drawing. The seed shifts it so covers differ. */
function Cover({ slug, topic, seed, className = '', sizes = '360px' }: { slug: string; topic: Topic; seed: number; className?: string; sizes?: string }) {
  const picture = blogImage(slug)
  if (picture) return <span className={`relative block overflow-hidden ${className}`}><Image src={picture.src} alt="" fill sizes={sizes} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></span>
  const { bg, ink } = TOPICS[topic]
  const n = (i: number, m: number) => ((seed + 3) * (i + 5) * 37) % m
  let art
  if (topic === 'Climate and disaster risk') {
    const cx = 120 + n(1, 180), cy = 40 + n(2, 80)
    art = Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={cx + i * 3} cy={cy + i * 2} rx={16 + i * 26} ry={9 + i * (13 + n(3, 5))} transform={`rotate(${-18 + n(4, 36)} ${cx} ${cy})`} />)
  } else if (topic === 'Data systems') {
    art = Array.from({ length: 21 }, (_, i) => { const h = 18 + n(i, 112); return <path key={i} d={`M${12 + i * 19} 160V${160 - h}`} strokeWidth="9" opacity={0.35 + n(i, 60) / 100} /> })
  } else if (topic === 'Cash and early action') {
    art = Array.from({ length: 15 }, (_, i) => <circle key={i} cx={20 + (i % 8) * 52 + (i > 7 ? 26 : 0)} cy={i > 7 ? 112 : 48} r={16 + n(i, 22)} />)
  } else if (topic === 'AI, voice and GIS') {
    art = Array.from({ length: 48 }, (_, i) => { const h = 6 + Math.abs(Math.sin(i * 0.31 + seed)) * (22 + n(i, 38)); return <path key={i} d={`M${10 + i * 8.1} ${80 - h}V${80 + h}`} strokeWidth="3.5" strokeLinecap="round" /> })
  } else {
    const pts = Array.from({ length: 7 }, (_, i) => [18 + i * 61, 30 + n(i, 100)])
    art = <><path d={'M' + pts.map((p) => p.join(' ')).join('L')} strokeDasharray="7 7" />{pts.map((p) => <circle key={p[0]} cx={p[0]} cy={p[1]} r="7" fill={bg} />)}</>
  }
  return <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" className={className} style={{ background: bg }} fill="none" stroke={ink} strokeWidth="2" aria-hidden="true">{art}</svg>
}

function Meta({ p, light }: { p: Card; light?: boolean }) {
  return <p className={`text-sm leading-5 ${light ? 'text-white/80' : 'text-coffee-light'}`}>{p.topic}, {p.readTime} read</p>
}

export default function BlogBrowser({ posts }: { posts: Card[] }) {
  const [topic, setTopic] = useState<Topic | null>(null)
  const [q, setQ] = useState('')
  const find = q.trim().toLowerCase()
  const filtering = !!topic || !!find
  const shown = posts.filter((p) => (!topic || p.topic === topic) && (!find || `${p.title} ${p.excerpt}`.toLowerCase().includes(find)))
  const [lead, ...others] = shown
  const side = filtering ? [] : others.slice(0, 3)
  const cards = filtering ? shown : others.slice(3, 9)
  const rows = filtering ? [] : others.slice(9)
  const seed = (p: Card) => posts.indexOf(p) + 1
  const chip = (on: boolean) => `min-h-[44px] rounded-full border px-3 text-[13px] font-medium transition-colors ${on ? 'border-coffee bg-coffee text-white' : 'border-beige-400 bg-white text-coffee hover:border-dusty-orange'}`

  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="flex flex-col gap-4 border-b border-beige-400 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          <button type="button" aria-pressed={!topic} onClick={() => setTopic(null)} className={chip(!topic)}>All articles</button>
          {(Object.keys(TOPICS) as Topic[]).map((t) => <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(topic === t ? null : t)} className={chip(topic === t)}>{t}</button>)}
        </div>
        <label className="shrink-0"><span className="sr-only">Search articles</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="h-11 w-full rounded-lg border border-beige-400 bg-white px-4 text-base text-coffee placeholder:text-coffee-light lg:w-40" />
        </label>
      </div>
      <p className="sr-only" role="status">{shown.length} articles shown</p>

      {!filtering && lead && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Link href={`/blog/${lead.slug}`} className="group flex flex-col overflow-hidden rounded-2xl text-white lg:col-span-7" style={{ background: TOPICS[lead.topic].bg }}>
            <Cover slug={lead.slug} sizes="(max-width: 1024px) 100vw, 640px" topic={lead.topic} seed={seed(lead)} className="aspect-[16/9] w-full lg:aspect-auto lg:min-h-[340px] lg:flex-1 lg:basis-0" />
            <span className="block p-6 lg:p-9">
              <Meta p={lead} light />
              <h2 className="mt-2 font-serif text-[30px] leading-[35px] !text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 lg:text-[42px] lg:leading-[47px]">{lead.title}</h2>
              <span className="mt-4 line-clamp-3 block max-w-xl leading-[26px] text-white/85">{lead.excerpt}</span>
            </span>
          </Link>
          <ul className="flex flex-col lg:col-span-5">
            {side.map((p) => (
              <li key={p.slug} className="flex flex-1 border-b border-beige-400 py-5 first:pt-0 last:border-0 last:pb-0">
                <Link href={`/blog/${p.slug}`} className="group flex w-full items-center gap-5">
                  <Cover slug={p.slug} topic={p.topic} seed={seed(p)} className="h-24 w-24 shrink-0 rounded-lg lg:h-36 lg:w-32" />
                  <span><Meta p={p} /><h3 className="mt-1 font-serif text-xl leading-[26px] text-coffee group-hover:underline group-hover:underline-offset-4 lg:text-2xl lg:leading-[30px]">{p.title}</h3></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {shown.length === 0 && <p className="py-16 text-lg text-coffee">No articles match. Try another word, or choose All articles.</p>}

      <ul className="mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="group block">
              <Cover slug={p.slug} topic={p.topic} seed={seed(p)} className="aspect-[3/2] w-full rounded-xl" />
              <div className="mt-4"><Meta p={p} /></div>
              <h3 className="mt-1 font-serif text-[22px] leading-7 text-coffee group-hover:underline group-hover:underline-offset-4">{p.title}</h3>
              <p className="mt-2 line-clamp-3 text-[15px] leading-6 text-coffee-light">{p.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>

      {rows.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-3xl text-coffee">More articles</h2>
          <ul className="mt-5 grid gap-x-12 lg:grid-cols-2">
            {rows.map((p) => (
              <li key={p.slug} className="border-t border-beige-400">
                <Link href={`/blog/${p.slug}`} className="group flex items-start gap-4 py-5">
                  <Cover slug={p.slug} sizes="144px" topic={p.topic} seed={seed(p)} className="aspect-[3/2] w-28 shrink-0 rounded-lg sm:w-36" />
                  <span><h3 className="font-serif text-xl leading-[26px] text-coffee group-hover:underline group-hover:underline-offset-4">{p.title}</h3><span className="mt-1 block"><Meta p={p} /></span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
