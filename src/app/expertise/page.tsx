import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import Link from 'next/link'
import { AREAS } from '@/lib/areas'
import Image from 'next/image'
import { AgentFlow } from '@/components/Schematics'

export const metadata: Metadata = {
  title: { absolute: 'Expertise · Data Systems, Climate Risk, Cash and Agentic AI — Alex Nwoko' },
  description:
    'Six areas of work: data systems, climate and disaster risk, preparedness, cash transfers, programme coordination and agentic AI.',
  alternates: { canonical: 'https://alexnwoko.com/expertise' },
}

const BREADCRUMB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://alexnwoko.com' },
    { '@type': 'ListItem', position: 2, name: 'Expertise', item: 'https://alexnwoko.com/expertise' },
  ],
}

type Proof = { src?: string; w?: number; h?: number; caption?: string; quote: string; name: string; role: string }

const PROOF: Record<string, Proof> = {
  'data-analytics': { src: '/work-samples/nga-fss-sector-dashboard-dec2018.png', w: 1734, h: 1200, caption: 'Nigeria Food Security Sector dashboard, December 2018', quote: 'He has demonstrated the capacities required to take on international IM assignments. Alex has significant technical experience and related contribution to the improvement of IM tools and data collection.', name: 'Michelle Hsu', role: 'Food Security Sector Coordinator, FAO Nigeria' },
  climate: { src: '/work-samples/afg-flood-risk-forecast-apr2024.png', w: 1323, h: 936, caption: 'Afghanistan 10-day flood risk forecast, April 2024', quote: 'His ethical, risk-informed, and forward-thinking approach makes him an invaluable leader in humanitarian geospatial information technologies and emergency response coordination.', name: 'Abdon Trowonou', role: 'Operations Director, iMMAP Inc. Headquarters' },
  preparedness: { src: '/work-samples/afg-cumulative-precipitation.png', w: 1324, h: 936, caption: 'Afghanistan cumulative rainfall comparison', quote: 'He proved to be an invaluable member of the team. Mr. Nwoko is able to work with a high degree of independence and in multicultural environment. He is conscientious and results-oriented.', name: 'Rafaelle Robelin', role: 'Shelter/NFI & CCCM Sector Coordinator, IOM Nigeria' },
  cash: { src: '/work-samples/iom-bangladesh-cbi-annual-dashboard-2019.png', w: 936, h: 662, caption: 'IOM Bangladesh cash response dashboard, 2019', quote: 'Alex has exceeded expectations as far as CBI is concerned. He has worked tirelessly to ensure a functioning system and trained and supported field staff and finance staff on systems strengthening.', name: 'Lauren Pearson', role: 'Programme Manager, IOM Bangladesh' },
  programme: { src: '/work-samples/cash-working-group-partners-operational-presence.png', w: 936, h: 662, caption: 'Cash Working Group partners in Afghanistan, by province', quote: 'Alex is an invaluable asset to iMMAP Inc., not only in Afghanistan but on a global scale. His exceptional leadership and problem-solving skills have consistently contributed to the success of the organization\'s mission.', name: 'Belo Mohammed', role: 'Country Representative, Afghanistan, iMMAP Inc.' },
  'agentic-ai': { quote: 'Alex consistently operates at the intersection of data, digital innovation and humanitarian emergency operational impact. His work reflects not just technical mastery, but innovation with strategic foresight.', name: 'Leslie Parker Odongkara', role: 'Coordinator, Food Security & Agriculture Cluster, FAO Afghanistan' },
}

/* Position of each area on the hero map, in percent */
const NODES: { id: string; label: string; x: number; y: number }[] = [
  { id: 'data-analytics', label: 'Data systems', x: 50, y: 9 },
  { id: 'climate', label: 'Climate risk', x: 86, y: 29 },
  { id: 'preparedness', label: 'Preparedness', x: 86, y: 71 },
  { id: 'cash', label: 'Cash transfers', x: 50, y: 91 },
  { id: 'programme', label: 'Programmes', x: 14, y: 71 },
  { id: 'agentic-ai', label: 'Agentic AI', x: 14, y: 29 },
]

export default function ExpertisePage() {
  return (
    <div>
      <JsonLd data={BREADCRUMB_JSON_LD} />
      <section className="bg-beige-200 pb-12 pt-28 lg:pb-16 lg:pt-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="font-serif text-[40px] leading-[44px] text-coffee lg:text-[60px] lg:leading-[62px]">Six areas of work, built on data and evidence</h1>
            <p className="mt-6 max-w-lg text-lg leading-[30px] text-coffee-light">Each area feeds the next. Loss and risk data informs preparedness, preparedness shapes cash and programme decisions, and the data systems hold it all together.</p>
          </div>
          <nav aria-label="Areas of work" className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[480px]">
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
                <polygon points={NODES.map((n) => `${n.x},${n.y}`).join(' ')} stroke="#C4703F" strokeWidth="0.5" />
                {NODES.map((n) => <line key={n.id} x1="50" y1="50" x2={n.x} y2={n.y} stroke="#A45E33" strokeWidth="0.5" strokeDasharray="1.6 1.2" />)}
              </svg>
              <p className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-coffee text-center font-serif text-lg leading-[22px] text-white lg:text-2xl lg:leading-7">Data and evidence</p>
              {NODES.map((n) => (
                <a key={n.id} href={`#${n.id}`} className="absolute flex min-h-[44px] w-[27%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg px-1 py-2 text-center text-[13px] font-semibold leading-[17px] text-white shadow-md transition-transform hover:scale-105 lg:min-h-[58px] lg:text-[17px] lg:leading-[21px]" style={{ left: `${n.x}%`, top: `${n.y}%`, background: n.id === 'agentic-ai' ? '#0B6A94' : n.id === 'climate' ? '#A45E33' : AREAS.find((a) => a.id === n.id)?.colour }}>{n.label}</a>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {AREAS.map((a, i) => {
        const p = PROOF[a.id]
        return (
          <section key={a.id} id={a.id} className={`scroll-mt-16 py-14 lg:py-20 ${i % 2 ? 'bg-beige-200/60' : 'bg-beige-50'}`}>
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
                <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                  {p.src ? (
                    <figure>
                      <a href={p.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-beige-400 bg-white shadow-[0_18px_40px_-24px_rgba(61,43,31,0.55)]">
                        <Image src={p.src} alt={p.caption ?? ''} width={p.w} height={p.h} sizes="(max-width: 1024px) 100vw, 640px" className="h-auto w-full" />
                      </a>
                      <figcaption className="mt-3 text-sm leading-5 text-coffee-light">{p.caption}. Select the picture to enlarge it.</figcaption>
                    </figure>
                  ) : (
                    <div className="rounded-lg bg-[#0B4F6C] p-6 lg:p-9">
                      <AgentFlow inputs={['Old records', 'Documents', 'Data files']} agents={[['Extract', 'Reads each source'], ['Map', 'Fits it to the data model'], ['Test', 'Runs automated checks'], ['Review', 'A second agent looks for errors']]} output="Clean, traceable data" label="A simplified view of how I set up agent work, with an evidence log at every step." />
                    </div>
                  )}
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
                  <h2 className="font-serif text-[30px] leading-[34px] text-coffee lg:text-[36px] lg:leading-[41px]">{a.title}</h2>
                  <p className="mt-4 text-[17px] leading-[28px] text-coffee-light">{a.text}</p>
                  <p className="mt-3 text-sm font-semibold leading-5 text-dusty-orange-dark">{a.where}</p>
                  <h3 className="mt-6 font-semibold !font-sans text-coffee">What I do</h3>
                  <ul className="mt-2 space-y-2">{a.does.map((d) => <li key={d} className="border-l-2 pl-4 leading-6 text-coffee-light" style={{ borderColor: a.colour }}>{d}</li>)}</ul>
                  <h3 className="mt-6 font-semibold !font-sans text-coffee">Tools and methods</h3>
                  <p className="mt-1 leading-6 text-coffee-light">{a.tools.join(', ')}</p>
                  {a.id === 'climate' && <Link href="/expertise/climate" className="mt-5 inline-block font-semibold text-dusty-orange-dark underline underline-offset-4">See climate and disaster risk work</Link>}
                  {a.id === 'agentic-ai' && <Link href="/innovations" className="mt-5 inline-block font-semibold text-dusty-orange-dark underline underline-offset-4">See the products</Link>}
                </div>
              </div>
              <blockquote className="mt-10 grid gap-3 border-t border-beige-400 pt-6 lg:grid-cols-12 lg:gap-14">
                <p className="font-serif text-xl leading-[30px] text-coffee lg:col-span-8 lg:text-2xl lg:leading-[34px]">&ldquo;{p.quote}&rdquo;</p>
                <footer className="text-sm leading-5 text-coffee-light lg:col-span-4 lg:pt-1.5"><span className="block text-base font-semibold text-coffee">{p.name}</span>{p.role}</footer>
              </blockquote>
            </div>
          </section>
        )
      })}

      <section className="bg-coffee py-16 text-white lg:py-24">
        <blockquote className="mx-auto max-w-4xl px-6">
          <p className="font-serif text-[26px] leading-9 lg:text-[38px] lg:leading-[50px]">&ldquo;His performance consistently demonstrated extraordinary technical ability, leadership, and innovation in support of data-driven cash programming. Alex&apos;s work reflects not just technical skill but strategic impact at the highest level.&rdquo;</p>
          <footer className="mt-6 text-white/80"><span className="font-semibold text-white">Samson Muradzikwa</span>, Regional Social Policy Advisor (MENA), UNICEF</footer>
          <Link href="/contact" className="mt-9 inline-flex h-12 items-center rounded-lg bg-gradient-to-r from-dusty-orange-dark to-darkred px-7 font-semibold text-white">Contact me</Link>
        </blockquote>
      </section>
    </div>
  )
}
