import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import JsonLd from '@/components/JsonLd'
import { AgentFlow, CashMatch, HazardQuery, PdmGrid, ReportLayers } from '@/components/Schematics'

export const metadata: Metadata = {
  title: { absolute: 'Innovations · AI Agents for Humanitarian Data — Alex Nwoko' },
  description:
    'AISA, Climate Anticipation Centre, ReportCentre, ReliefCash: systems I am designing to advance humanitarian data, coordination, and anticipatory action.',
  alternates: { canonical: 'https://alexnwoko.com/innovations' },
}

const BREADCRUMB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://alexnwoko.com' },
    { '@type': 'ListItem', position: 2, name: 'Innovations', item: 'https://alexnwoko.com/innovations' },
  ],
}

type Product = {
  id: string; name: string; full?: string; stage: 0 | 1 | 2; stageText: string; colour: string; dark: string
  line: string; problem: string; does: string[]; tech: string[]; targets?: string[]; drawing: ReactNode; link?: [string, string]
}

const STAGES = ['Concept', 'Prototype', 'In use']

const PRODUCTS: Product[] = [
  {
    id: 'pdm-framework', name: 'PDM Meta-Analysis Framework', stage: 2, stageText: 'In use, adopted by the Ethiopia Cash Working Group', colour: '#2D8B4E', dark: '#1F5C35',
    line: 'One shared way for cash partners to measure results together.',
    problem: 'Each partner runs its own post-distribution monitoring, with its own questions and sampling. The results cannot be added up.',
    does: ['Reads every partner survey against the same analysis areas', 'Checks transfer amounts against the cost of basic needs', 'Shows who was missed, and why', 'Used on surveys of over 1,500 households'],
    tech: ['Python', 'KoboToolbox', 'Power BI', 'statsmodels'], drawing: <PdmGrid />, link: ['/blog/measuring-joint-response-for-cash-transfer', 'Read how the method works'],
  },
  {
    id: 'aisa', name: 'AISA', full: 'Agentic Intersectoral Situational Analysis', stage: 1, stageText: 'Architecture and prototyping', colour: '#009EDB', dark: '#0B4F6C',
    line: 'A team of AI agents that turns field reports into a draft situation analysis.',
    problem: 'Field reports arrive faster than people can read them, and each agency analyses its own. Few teams see the whole picture in time.',
    does: ['Reads and sorts field reports by sector, place and need', 'Lets a user switch between an agency view and a sector view', 'Scores how confident it is and points out missing information', 'Drafts situation reports, country profiles and briefing notes'],
    tech: ['LangGraph', 'Claude API', 'FastAPI', 'React', 'PostgreSQL', 'Qdrant', 'Neo4j'], targets: ['A five-page draft report in under 15 minutes', 'Over 85% accuracy when sorting reports by theme'],
    drawing: <AgentFlow inputs={['Field reports', 'Assessments', 'Partner data']} agents={[['Reader', 'Pulls out facts and sources'], ['Sorter', 'Tags sector, place and need'], ['Analyst', 'Compares and finds gaps'], ['Checker', 'Tests claims against sources']]} output="Situation report, ready to share" label="Each agent has one job. Nothing is published without a person." />,
    link: ['/blog/future-of-humanitarian-im-is-agentic', 'Read why I think this work is becoming agentic'],
  },
  {
    id: 'climate-anticipation', name: 'Climate Anticipation Centre', stage: 0, stageText: 'Concept and architecture', colour: '#C4703F', dark: '#7A3A17',
    line: 'Ask a question about hazard risk in plain words and get a map and an action list.',
    problem: 'Most hazard platforms hold good data, but you need GIS skills to use them. The people who must act early often cannot.',
    does: ['Watches several hazards and compares them with who and what is exposed', 'Uses AI weather models for fast 10-day forecasts', 'Answers questions typed in everyday language', 'Prepares action checklists and message templates for each hazard'],
    tech: ['LangGraph', 'Claude API', 'PostGIS', 'GeoServer', 'GraphCast', 'Mapbox'], targets: ['At least 24 hours of warning', 'Action packs ready in under 15 minutes'], drawing: <HazardQuery />, link: ['/blog/geoai-for-humanitarians', 'Read my introduction to GeoAI'],
  },
  {
    id: 'reportcentre', name: 'ReportCentre', stage: 0, stageText: 'Concept and design', colour: '#7B4B94', dark: '#4C2C5E',
    line: 'The reporting platform I would build after ReportHub.',
    problem: 'ReportHub gave 220+ partners in Afghanistan one place to report. The next step is helping them use what they report.',
    does: ['Forms that teams can build without code and fill in offline', 'Finds gaps and overlaps between partners', 'Writes a first draft of the main messages', 'Connects to Power BI, ArcGIS, Python, IATI and HDX'],
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Power BI'], drawing: <ReportLayers />, link: ['/blog/why-i-build-systems-not-dashboards', 'Read why I build systems, not dashboards'],
  },
  {
    id: 'reliefcash', name: 'ReliefCash', stage: 0, stageText: 'Concept and design', colour: '#8B3A2F', dark: '#5E241C',
    line: 'Joint targeting for cash programmes, so one household is not counted twice.',
    problem: 'Several agencies give cash in the same places without seeing each other\u2019s lists. Some families are listed twice and others are missed.',
    does: ['Matches lists without sharing personal details', 'Shows all agencies\u2019 cash plans in one live view', 'Works out a fair transfer amount from local prices', 'Keeps a full record of every decision'],
    tech: ['PostgreSQL', 'Privacy-preserving hashing', 'Python', 'React Native', 'Power BI'], drawing: <CashMatch />,
  },
]

function Track({ stage, light }: { stage: number; light?: boolean }) {
  return (
    <span className="flex items-center gap-1.5" role="img" aria-label={`Stage: ${STAGES[stage]}`}>
      {STAGES.map((s, i) => <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= stage ? (light ? 'bg-[#F2B98C]' : 'bg-dusty-orange') : light ? 'bg-white/25' : 'bg-beige-300'}`} />)}
    </span>
  )
}

export default function InnovationsPage() {
  return (
    <div>
      <JsonLd data={BREADCRUMB_JSON_LD} />
      <section className="bg-gradient-to-br from-[#1F140A] via-[#3D2B1F] to-[#5C3317] pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[40px] leading-[44px] !text-white lg:text-[64px] lg:leading-[66px]">New tools for problems I met in the field</h1>
            <p className="mt-6 max-w-xl text-lg leading-[30px] text-white/85">Five tools I have designed from a decade of humanitarian data work. One is in use, one is a prototype, and three are still ideas on paper. AI does the reading and sorting. People make the decisions.</p>
          </div>
          <nav aria-label="Tools by stage" className="lg:col-span-5 lg:pt-3">
            <div className="mb-3 grid grid-cols-3 gap-1.5 text-[13px] text-white/75" aria-hidden="true">{STAGES.map((s) => <span key={s}>{s}</span>)}</div>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="group block border-t border-white/20 py-3.5">
                    <Track stage={p.stage} light />
                    <span className="mt-2.5 block font-serif text-xl leading-6 group-hover:underline group-hover:underline-offset-4">{p.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {PRODUCTS.map((p, i) => (
        <article key={p.id} id={p.id} className={`scroll-mt-16 lg:grid lg:min-h-[640px] lg:grid-cols-2 ${i % 2 ? 'bg-beige-200/70' : 'bg-beige-50'}`}>
          <div className={`flex items-center px-6 py-10 lg:px-14 lg:py-16 ${i % 2 ? 'lg:order-2' : ''}`} style={{ background: p.dark }}>
            <div className="mx-auto w-full max-w-md">{p.drawing}</div>
          </div>
          <div className="flex items-center px-6 py-10 lg:px-14 lg:py-16">
            <div className={`w-full max-w-[520px] ${i % 2 ? 'lg:ml-auto' : ''}`}>
              <div className="max-w-[200px]"><Track stage={p.stage} /></div>
              <p className="mt-2.5 text-sm font-semibold text-dusty-orange-dark">{p.stageText}</p>
              <h2 className="mt-3 font-serif text-[32px] leading-9 text-coffee lg:text-[42px] lg:leading-[46px]">{p.name}</h2>
              {p.full && <p className="mt-1 text-coffee-light">{p.full}</p>}
              <p className="mt-4 text-xl leading-[30px] text-coffee">{p.line}</p>
              <p className="mt-4 leading-[26px] text-coffee-light">{p.problem}</p>
              <ul className="mt-5 space-y-2">
                {p.does.map((d) => <li key={d} className="border-l-2 pl-4 leading-[26px] text-coffee-light" style={{ borderColor: p.colour }}>{d}</li>)}
              </ul>
              <details className="mt-6 border-t border-beige-400 pt-1">
                <summary className="cursor-pointer py-3 font-semibold text-coffee">{['How it would be built', 'How it is being built', 'What it is built with'][p.stage]}</summary>
                <p className="pb-2 leading-[26px] text-coffee-light">{p.tech.join(', ')}</p>
                {p.targets && <p className="pb-2 leading-[26px] text-coffee-light"><span className="font-semibold text-coffee">Targets, not results yet:</span> {p.targets.join('. ')}.</p>}
              </details>
              {p.link && <Link href={p.link[0]} className="mt-4 inline-block font-semibold text-dusty-orange-dark underline underline-offset-4">{p.link[1]}</Link>}
            </div>
          </div>
        </article>
      ))}

      <section className="bg-coffee py-16 text-white lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 lg:flex-row lg:items-center">
          <h2 className="max-w-2xl font-serif text-3xl !text-white lg:text-[40px] lg:leading-[46px]">Want to test one of these with your team?</h2>
          <Link href="/contact" className="inline-flex h-12 items-center rounded-lg bg-gradient-to-r from-dusty-orange-dark to-darkred px-7 font-semibold text-white">Contact me</Link>
        </div>
      </section>
    </div>
  )
}
