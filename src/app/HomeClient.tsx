'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import DeltaAtUNDRR from '@/components/DeltaAtUNDRR'
import LogoStrip, { CLUSTER_LOGOS, PARTNER_LOGOS } from '@/components/LogoStrip'
import ServicesInfographic from '@/components/ServicesInfographic'
import Testimonial, { TestimonialRow } from '@/components/Testimonial'
import WorkSamplesMarquee from '@/components/WorkSamplesMarquee'

/* ───────── Pillar icons (inline SVG, stroke follows pillar color) ───────── */
type PillarIconName = 'chart' | 'map' | 'globe' | 'coins'
function PillarIcon({ name, color }: { name: PillarIconName; color: string }) {
  const shared = {
    width: 40,
    height: 40,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  switch (name) {
    case 'chart':
      return (
        <svg {...shared}>
          <path d="M3 3v18h18" />
          <rect x="7" y="12" width="3" height="6" fill={color} fillOpacity="0.15" />
          <rect x="12" y="7" width="3" height="11" fill={color} fillOpacity="0.15" />
          <rect x="17" y="14" width="3" height="4" fill={color} fillOpacity="0.15" />
        </svg>
      )
    case 'map':
      return (
        <svg {...shared}>
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
          <line x1="9" y1="3" x2="9" y2="18" />
          <line x1="15" y1="6" x2="15" y2="21" />
        </svg>
      )
    case 'globe':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <path d="M12 3a13 13 0 0 1 4 9 13 13 0 0 1-4 9 13 13 0 0 1-4-9 13 13 0 0 1 4-9z" />
        </svg>
      )
    case 'coins':
      return (
        <svg {...shared}>
          <circle cx="9" cy="10" r="6" />
          <path d="M14.5 10.5a6 6 0 0 1 5.5 5.9 6 6 0 0 1-9.5 4.7" />
          <path d="M7.5 8v4h3" />
        </svg>
      )
  }
}

/* ───────── Data ───────── */
const pillars: {
  id: string
  title: string
  color: string
  icon: PillarIconName
  desc: string
  href: string
}[] = [
  {
    id: 'data',
    title: 'Data Analytics & Information Management',
    color: '#009EDB',
    icon: 'chart',
    desc: 'Designing reporting platforms, analytical frameworks, and data pipelines that transform raw humanitarian data into actionable intelligence for decision-makers.',
    href: '/expertise#data-analytics',
  },
  {
    id: 'gis',
    title: 'GIS & Remote Sensing',
    color: '#7B4B94',
    icon: 'map',
    desc: 'Building geospatial analysis tools and multi-hazard platforms that map risk, track displacement, and guide resource allocation across complex emergencies.',
    href: '/expertise#gis',
  },
  {
    id: 'climate',
    title: 'Climate Analytics & DRR',
    color: '#C4703F',
    icon: 'globe',
    desc: 'Developing early warning systems, climate trigger thresholds, and anticipatory action frameworks that shift humanitarian response from reactive to predictive.',
    href: '/expertise#climate',
  },
  {
    id: 'cash',
    title: 'Humanitarian Cash Programming',
    color: '#8B3A2F',
    icon: 'coins',
    desc: 'Creating post-distribution monitoring frameworks, cash delivery dashboards, and inter-agency impact assessments that ensure cash reaches the most vulnerable.',
    href: '/expertise#cash',
  },
]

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
    desc: 'First-ever inter-agency cash impact assessment unifying over 1,500 household surveys from multiple agencies in Ethiopia.',
    tags: ['Cash Programming', 'Power BI', 'Python'],
  },
]

/* ───────── Counter Hook ───────── */
function useCounter(target: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0)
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

/* ───────── Home Page ───────── */
export default function Home() {
  const aboutFade = useFadeIn()
  const pillarsFade = useFadeIn()

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #3D2B1F 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />

        <div className="relative max-w-4xl mx-auto px-6 text-center pt-20">
          <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-700 font-medium">Open to Opportunities</span>
          </div>
          <p className="text-xs uppercase tracking-[0.3em] text-dusty-orange font-semibold mb-6 animate-fade-in-up">
            Data Analytics &middot; GIS &amp; Remote Sensing &middot; Climate &amp; DRR &middot; Cash Programming &middot; Innovation &middot; Program Leadership
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-coffee-muted font-medium mb-4 animate-fade-in-up delay-75">
            Global Disaster Data Expert, UNDRR Bonn &middot; DELTA Resilience data team
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-coffee leading-[1.15] mb-8 animate-fade-in-up delay-100">
            Building the data systems behind{' '}
            <span className="gradient-text">disaster risk reduction, development programmes, and humanitarian action</span>
          </h1>
          <p className="text-lg md:text-xl text-coffee-light/80 max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in-up delay-200">
            I design and coordinate the data platforms, geospatial intelligence, disaster risk tools, information management and cash programming frameworks that UN agencies, national governments, and humanitarian partners depend on to make decisions that change lives, across six countries, multi-million-dollar portfolios, and a decade at the intersection of disaster risk, development, and humanitarian action. Currently in Bonn, bringing the disaster-risk perspective to DELTA Resilience, UNDRR&rsquo;s system for tracking disaster losses and damages across 85 countries, and framing how its losses and damages record is enriched to drive predictable climate action, early warning, emergency response, and long-term resilience and recovery.
          </p>

          {/* Core Skill Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 animate-fade-in-up delay-250 max-w-3xl mx-auto">
            {[
              { label: 'Data Analytics & IM', color: '#009EDB' },
              { label: 'Performance Monitoring', color: '#009EDB' },
              { label: 'GIS & Remote Sensing', color: '#7B4B94' },
              { label: 'GeoAI', color: '#7B4B94' },
              { label: 'Climate Risk Monitoring', color: '#C4703F' },
              { label: 'Early Warning Systems', color: '#C4703F' },
              { label: 'Anticipatory Action', color: '#C4703F' },
              { label: 'Disaster Risk Reduction', color: '#C4703F' },
              { label: 'Cash Transfer Programming', color: '#8B3A2F' },
              { label: 'Targeting & PDM', color: '#8B3A2F' },
              { label: 'Program Management', color: '#3D2B1F' },
              { label: 'Generative AI & NLP', color: '#3D2B1F' },
            ].map((tag) => (
              <span
                key={tag.label}
                className="text-[11px] px-3 py-1.5 rounded-full border font-medium"
                style={{ borderColor: tag.color + '50', color: tag.color }}
              >
                {tag.label}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-gradient-to-r from-dusty-orange to-darkred text-white rounded-lg font-medium text-sm hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              View My Work
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-coffee/20 text-coffee rounded-lg font-medium text-sm hover:border-dusty-orange hover:text-dusty-orange hover:-translate-y-0.5 transition-all"
            >
              Read My Story
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-coffee/20 rounded-full flex items-start justify-center p-1.5">
              <div className="w-1.5 h-3 bg-dusty-orange/60 rounded-full" />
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

      {/* ═══ EXPERTISE PILLARS ═══ */}
      <section className="pt-12 pb-24">
        <div
          ref={pillarsFade.ref}
          className={`max-w-6xl mx-auto px-6 transition-all duration-700 ${pillarsFade.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-dusty-orange font-semibold mb-3">Expertise</p>
          <h2 className="font-serif text-3xl md:text-4xl text-coffee mb-4">Four Pillars of Practice</h2>
          <p className="text-coffee-muted max-w-2xl mb-12">
            A decade of humanitarian work distilled into four interconnected domains, each reinforcing the others, together forming a complete approach to crisis information architecture.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="card-hover bg-white rounded-2xl p-8 border border-beige-300 group"
                style={{ borderTopColor: pillar.color, borderTopWidth: '3px' }}
              >
                <span className="mb-4 block"><PillarIcon name={pillar.icon} color={pillar.color} /></span>
                <h3 className="font-serif text-xl text-coffee mb-3 group-hover:text-dusty-orange transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm text-coffee-muted leading-relaxed">{pillar.desc}</p>
              </Link>
            ))}
          </div>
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
