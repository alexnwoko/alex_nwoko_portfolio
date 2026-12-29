'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import DeltaAtUNDRR from '@/components/DeltaAtUNDRR'
import LogoStrip, { CLUSTER_LOGOS, PARTNER_LOGOS } from '@/components/LogoStrip'
import ServicesInfographic from '@/components/ServicesInfographic'
import Testimonial, { TestimonialRow } from '@/components/Testimonial'
import WorkSamplesMarquee from '@/components/WorkSamplesMarquee'
import { AREAS } from '@/lib/areas'

/* ───────── Data ───────── */

const stats = [
  { value: 200, suffix: '+', label: 'Organizations Supported' },
  { value: 6, suffix: '', label: 'Countries of Operation' },
  { value: 9.7, suffix: 'M', prefix: '$', label: 'Program Budget Managed' },
  { value: 10, suffix: '+', label: 'Years of Experience' },
]

const featuredProjects = [
  {
    title: 'ReportHub',
    pillar: 'data',
    pillarColor: '#009EDB',
    desc: 'Multi-cluster humanitarian reporting platform supporting 200+ organizations across Afghanistan for inter-agency response monitoring and HRP tracking.',
    tags: ['Platform Design', 'Data Architecture', 'Partner Coordination'],
  },
  {
    title: 'HSDC, Humanitarian Spatial Data Center',
    pillar: 'gis',
    pillarColor: '#7B4B94',
    desc: 'Multi-hazard geospatial analysis and forecasting system integrating earthquake, flood, drought, and conflict data for Afghanistan.',
    tags: ['GeoAI', 'Remote Sensing', 'Risk Analysis'],
  },
  {
    title: 'PDM Meta-Analysis Framework',
    pillar: 'cash',
    pillarColor: '#8B3A2F',
    desc: 'Inter-agency cash monitoring with multiple agencies in the Ethiopia Cash Working Group, covering over 1,500 households.',
    tags: ['Cash Programming', 'Power BI', 'Python'],
  },
]

/* ───────── Counter Hook ───────── */
function useCounter(target: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(target)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    if (!startOnView || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const startTime = performance.now()
          const animate = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(eased * target)
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration, startOnView])

  return { count, ref }
}

/* ───────── Fade-in Hook ───────── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

/* ───────── Stat Card ───────── */
function StatCard({ stat }: { stat: typeof stats[0] }) {
  const { count, ref } = useCounter(stat.value)
  const display = stat.value % 1 !== 0 ? count.toFixed(1) : Math.round(count).toString()

  return (
    <div ref={ref} className="text-center p-6">
      <div className="font-serif text-4xl md:text-5xl text-coffee mb-2">
        {stat.prefix || ''}{display}{stat.suffix}
      </div>
      <div className="text-sm text-coffee-muted uppercase tracking-wider">{stat.label}</div>
    </div>
  )
}


const LITERACY = [
  { name: 'Diagnose', text: 'At UNDRR, helped expand and launch two assessments with Regional Office colleagues. The Data Ecosystem Maturity Assessment (DEMA) looks at the wider system: who is involved, how data flows, and how it is governed. The Disaster Data Readiness Assessment (DARA) goes deeper into the disaster records themselves: whether they exist, can be trusted and can be reached. Countries use the results to write their own action plan.', href: '', link: '' },
  { name: 'Assess', text: 'Surveyed 150 humanitarian staff in Afghanistan on their data and assessment gaps in 2023, then ran a data literacy training needs assessment in 2024.', href: '', link: '' },
  { name: 'Train', text: 'Launched a data literacy programme that trained over 1,200 government and humanitarian staff in Afghanistan, with sessions in Pashto and Dari. Trained over 170 UNICEF staff and partners in Ethiopia.', href: 'https://immap.org/news-and-stories/strengthening-humanitarian-capacities-in-afghanistan-with-reporthub', link: 'Read about the programme' },
  { name: 'Scale', text: 'Developed e-learning with UNITAR on tracking hazardous events and disaster losses, for governments and their partners.', href: 'https://event.unitar.org/full-catalog/tracking-hazardous-events-and-disaster-losses-and-damages-delta-resilience', link: 'See the course' },
]
const PRODUCTS = [
  { name: 'Multi-agent orchestration', text: 'Set up specialised agents with clear roles, a shared decision log, and rules for when to escalate to a person.' },
  { name: 'Agentic software engineering', text: 'From requirements and data models to working software, with automated tests and human approval before release.' },
  { name: 'AI governance and evaluation', text: 'Independent review agents, written pass or fail checks, and confidence thresholds before a recommendation is used.' },
  { name: 'Product management', text: 'User research, requirements, roadmaps and release gates. Founder and product lead of Vendoh and Makket (in development), and builder of the AISA prototype.' },
]

/* ───────── Home Page ───────── */
export default function Home() {
  const aboutFade = useFadeIn()

  return (
    <>
      <section className="pt-[88px] pb-12 lg:pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-x-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-3 lg:mb-3 lg:block">
                <Image src="/images/alex-nwoko-headshot.jpg" alt="" width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover lg:hidden" />
                <div>
                  <p className="text-xl font-semibold leading-6 text-coffee lg:leading-7">Alex Nwoko</p>
                  <p className="text-[13px] font-medium leading-[18px] text-dusty-orange-dark lg:text-base lg:leading-6">Data systems, programme coordination and agentic AI</p>
                </div>
              </div>
              <h1 className="mb-3 font-serif text-[30px] leading-[35px] text-coffee lg:mb-5 lg:text-[44px] lg:leading-[50px]">Data systems architect for climate, disaster risk, humanitarian and development programmes</h1>
              <p className="mb-3 font-semibold leading-6 text-coffee lg:mb-4 lg:text-lg lg:leading-7">Global Disaster Data Expert working on the DELTA Resilience platform in the data team in UNDRR&rsquo;s Bonn office.</p>
              <p className="mb-5 leading-6 text-coffee-light lg:mb-7 lg:text-lg lg:leading-[30px]">I design the data systems and coordinate the programmes that depend on them. Since 2017 I have worked with UNDRR, UNICEF, IOM, FAO and iMMAP in Germany, Ethiopia, Bangladesh, Switzerland, Nigeria and Afghanistan.</p>
              <div className="flex flex-col gap-3 lg:flex-row lg:gap-4">
                <Link href="/projects" className="inline-flex h-12 items-center justify-center rounded-lg bg-gradient-to-r from-dusty-orange to-darkred px-7 text-[15px] font-semibold text-white lg:h-[52px]">See my work</Link>
                <Link href="/about#career" className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-coffee/30 px-7 text-[15px] font-semibold text-coffee lg:h-[52px]">Career history</Link>
              </div>
            </div>
            <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
              <Image src="/images/alex-nwoko-headshot.jpg" alt="Alex Nwoko" width={360} height={360} priority className="h-[360px] w-[360px] rounded-2xl border border-beige-300 object-cover" />
            </div>
          </div>
          <h2 className="mt-10 font-serif text-2xl leading-8 text-coffee lg:mt-12 lg:text-[28px]">Six areas of work, built on data and evidence</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {AREAS.map((a) => (
              <li key={a.title} data-proof className="rounded-xl border border-beige-300 border-t-4 bg-white p-5" style={{ borderTopColor: a.colour }}>
                <h3 className="font-serif text-[21px] leading-7 text-coffee"><Link href={`/expertise#${a.id}`} className="underline-offset-4 hover:underline">{a.title}</Link></h3>
                <p className="mt-1.5 text-[15px] leading-[22px] text-coffee-light">{a.text}</p>
                <p className="mt-2 text-[13px] font-semibold leading-[18px] text-dusty-orange-dark">{a.where}</p>
              </li>
            ))}
          </ul>
          <div data-proof className="mt-3 rounded-xl border border-beige-300 bg-white p-5 lg:mt-5 lg:p-7">
            <h3 className="font-serif text-[26px] leading-8 text-coffee">Data literacy and training</h3>
            <ul className="mt-3 grid gap-x-10 gap-y-5 lg:grid-cols-2">
              {LITERACY.map((x) => (
                <li key={x.name} className="border-l-2 border-dusty-orange pl-4">
                  <p className="font-semibold leading-6 text-coffee">{x.name}</p>
                  <p className="text-[15px] leading-[22px] text-coffee-light">{x.text}</p>
                  {x.href && <a href={x.href} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[15px] font-semibold text-dusty-orange-dark underline underline-offset-4">{x.link}</a>}
                </li>
              ))}
            </ul>
          </div>
          <div data-proof className="mt-3 rounded-xl border border-beige-300 bg-beige-100 p-5 lg:mt-5 lg:p-7">
            <div className="grid gap-5 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-semibold text-dusty-orange-dark">Across all six areas</p>
                <h3 className="mt-1 font-serif text-[26px] leading-8 text-coffee">Agentic AI leadership and product development</h3>
                <p className="mt-2 text-[15px] leading-[22px] text-coffee-light">I lead teams of AI agents through data, software and product work. Agents do the building and checking. A person makes the decisions.</p>
                <Link href="/innovations" className="mt-3 inline-block text-[15px] font-semibold text-dusty-orange-dark underline underline-offset-4">See the products</Link>
              </div>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8">
                {PRODUCTS.map((x) => (
                  <li key={x.name} className="border-l-2 border-dusty-orange pl-4">
                    <p className="font-semibold leading-6 text-coffee">{x.name}</p>
                    <p className="text-sm leading-5 text-coffee-light">{x.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DELTA RESILIENCE AT UNDRR — current-role panel ═══ */}
      <DeltaAtUNDRR />

      {/* ═══ WORK SAMPLES MARQUEE ═══ */}
      <section className="pt-14 pb-7 bg-beige-100">
        <div
          ref={aboutFade.ref}
          className={`transition-all duration-700 ${aboutFade.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="max-w-6xl mx-auto px-6 mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-dusty-orange font-semibold mb-3">Portfolio Insight</p>
            <h2 className="font-serif text-3xl md:text-4xl text-coffee mb-3">A Decade of Leading Disaster and Humanitarian Analytics, Data Systems, Field Coordination and Information Management</h2>
            <p className="text-base text-coffee-light/80 leading-relaxed max-w-3xl mb-6">
              A snapshot of work I have led across a decade of practice, the operational dashboards, sectoral analytics, vulnerability maps, situation analyses, post-distribution monitoring frameworks and inter-agency coordination products that have supported response and decision-making across Afghanistan, Bangladesh, Ethiopia, Nigeria, and the global humanitarian architecture.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-3xl">
              <Link
                href="/about"
                className="group block p-4 rounded-lg border border-beige-300 bg-white hover:border-dusty-orange hover:shadow-sm transition-all"
              >
                <p className="text-sm font-semibold text-coffee group-hover:text-dusty-orange transition-colors">
                  About <span aria-hidden="true">→</span>
                </p>
                <p className="text-xs text-coffee-muted mt-1 leading-relaxed">
                  The guiding principles behind my vision of a data-enabled world.
                </p>
              </Link>
              <Link
                href="/blog"
                className="group block p-4 rounded-lg border border-beige-300 bg-white hover:border-dusty-orange hover:shadow-sm transition-all"
              >
                <p className="text-sm font-semibold text-coffee group-hover:text-dusty-orange transition-colors">
                  Blog <span aria-hidden="true">→</span>
                </p>
                <p className="text-xs text-coffee-muted mt-1 leading-relaxed">
                  Thought leadership in disaster risk reduction, development and humanitarian data, climate action and innovation.
                </p>
              </Link>
            </div>
          </div>
          <WorkSamplesMarquee />
          <p className="text-xs text-coffee-muted/70 italic text-center mt-4 px-6">
            Hover to pause. Click to enlarge.
          </p>
        </div>
      </section>

      {/* ═══ SERVICES INFOGRAPHIC — 6 capability cells, iMMAP-pattern orb icons ═══ */}
      <ServicesInfographic />

      {/* ═══ PARTNERS & DONORS logo strip ═══ */}
      <LogoStrip
        heading="Donors"
        intro="The donors whose funding has underwritten country-level disaster risk reduction and humanitarian response across a decade of this work."
        logos={PARTNER_LOGOS}
        backgroundClassName="bg-beige-100"
      />

      {/* ═══ GLOBAL CLUSTERS logo strip — the inter-agency clusters I have supported ═══ */}
      <LogoStrip
        heading="Humanitarian Clusters"
        intro="Information management and analysis support across the global cluster system and country-level Cash Working Groups."
        logos={CLUSTER_LOGOS}
        backgroundClassName="bg-beige-200/60"
      />

      {/* ═══ TESTIMONIAL, iMMAP HQ ═══ */}
      <Testimonial
        quote="His ability to synthesize complex data into actionable insights enhanced iMMAP's visibility and credibility among senior stakeholders. He consistently rated as 'exceeding expectations' in formal evaluations."
        name="Abdon Trowonou"
        title="Operations Director"
        org="iMMAP Inc. Headquarters"
        pillarColor="#009EDB"
        variant="accent"
      />

      {/* ═══ IMPACT METRICS ═══ */}
      <section className="py-24 bg-beige-200/50">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.2em] text-dusty-orange font-semibold mb-3 text-center">Impact</p>
          <h2 className="font-serif text-3xl md:text-4xl text-coffee mb-12 text-center">By the Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIAL ROW ═══ */}
      <TestimonialRow
        testimonials={[
          {
            quote: 'Alex is an invaluable asset to iMMAP Inc., not only in Afghanistan but on a global scale. His exceptional leadership and problem-solving skills have consistently contributed to the success of the organization\'s mission.',
            name: 'Belo Mohammed',
            title: 'Country Representative, Afghanistan',
            org: 'iMMAP Inc.',
            pillarColor: '#009EDB',
          },
          {
            quote: 'Alex is a hard working and reliable team member, he often goes above and beyond his ToR to meet mission requirements. He has a level of professionalism that leaves his team confident when asking Alex to represent externally.',
            name: 'Lauren Pearson',
            title: 'Programme Manager',
            org: 'IOM Bangladesh',
            pillarColor: '#8B3A2F',
          },
          {
            quote: 'Alex is and has been a great value to the Afghanistan team and program. His commitment and dedication have brought the program as a whole to the next level.',
            name: 'Coen Gorter',
            title: 'Country Representative, Afghanistan',
            org: 'iMMAP Inc.',
            pillarColor: '#009EDB',
          },
        ]}
      />

      {/* ═══ MORE TESTIMONIALS ═══ */}
      <TestimonialRow
        testimonials={[
          {
            quote: 'He proved to be an invaluable member of the team. Mr. Nwoko is able to work with a high degree of independence and in multicultural environment. He is conscientious and results-oriented.',
            name: 'Rafaelle Robelin',
            title: 'Shelter/NFI & CCCM Sector Coordinator',
            org: 'IOM Nigeria',
            pillarColor: '#7B4B94',
          },
          {
            quote: 'He has demonstrated the capacities required to take on international IM assignments. Alex has significant technical experience and related contribution to the improvement of IM tools.',
            name: 'Michelle Hsu',
            title: 'Food Security Sector Coordinator',
            org: 'FAO Nigeria',
            pillarColor: '#C4703F',
          },
          {
            quote: 'His ethical, risk-informed, and forward-thinking approach makes him an invaluable leader in humanitarian geospatial information technologies and emergency response coordination.',
            name: 'Abdon Trowonou',
            title: 'Operations Director',
            org: 'iMMAP Inc. Headquarters',
            pillarColor: '#C4703F',
          },
        ]}
      />

      {/* ═══ FEATURED PROJECTS ═══ */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.2em] text-dusty-orange font-semibold mb-3">Selected Work</p>
          <h2 className="font-serif text-3xl md:text-4xl text-coffee mb-4">Featured Projects</h2>
          <p className="text-coffee-muted max-w-2xl mb-12">
            Systems and platforms designed for real operational impact, built in active humanitarian responses and used by hundreds of organizations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {featuredProjects.map((project, i) => (
              <div
                key={i}
                className="card-hover bg-white rounded-2xl p-8 border border-beige-300"
                style={{ borderLeftColor: project.pillarColor, borderLeftWidth: '4px' }}
              >
                <span
                  className="text-[10px] uppercase tracking-widest font-semibold mb-3 block"
                  style={{ color: project.pillarColor }}
                >
                  {project.pillar === 'data' && 'Data Analytics & IM'}
                  {project.pillar === 'gis' && 'GIS & Remote Sensing'}
                  {project.pillar === 'cash' && 'Cash Programming'}
                </span>
                <h3 className="font-serif text-lg text-coffee mb-3">{project.title}</h3>
                <p className="text-sm text-coffee-muted leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-3 py-1 rounded-full border border-beige-300 text-coffee-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-coffee/20 rounded-lg text-sm font-medium text-coffee hover:border-dusty-orange hover:text-dusty-orange transition-all"
            >
              View All Projects &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIAL, UNICEF ═══ */}
      <Testimonial
        quote="His performance consistently demonstrated extraordinary technical ability, leadership, and innovation in support of data-driven cash programming. Alex's work reflects not just technical skill but strategic impact at the highest level."
        name="Samson Muradzikwa"
        title="Regional Social Policy Advisor (MENA), Former Chief of Social Policy"
        org="UNICEF Ethiopia"
        pillarColor="#8B3A2F"
      />

      {/* ═══ CTA ═══ */}
      <section className="py-24 bg-coffee text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
            Let&rsquo;s Build Something That Matters
          </h2>
          <p className="text-beige-400 mb-10 leading-relaxed">
            Whether you need a disaster risk and humanitarian data systems architect, a GIS and remote sensing specialist, a climate risk and anticipatory action advisor, or a technical lead for cash transfer programming, I&rsquo;d love to connect.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-dusty-orange to-darkred text-white rounded-lg font-medium text-sm hover:-translate-y-0.5 hover:shadow-lg transition-all"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}
