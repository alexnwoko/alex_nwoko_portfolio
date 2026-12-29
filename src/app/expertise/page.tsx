import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import Link from 'next/link'
import { AREAS } from '@/lib/areas'
import Testimonial, { TestimonialRow } from '@/components/Testimonial'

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

export default function ExpertisePage() {
  return (
    <div className="pt-24 pb-16">
      <JsonLd data={BREADCRUMB_JSON_LD} />
      <section className="mx-auto max-w-6xl px-6 pb-10 lg:pt-8">
        <h1 className="mb-4 font-serif text-[34px] leading-10 text-coffee lg:text-5xl lg:leading-[54px]">Six areas of work, built on data and evidence</h1>
        <p className="max-w-3xl text-lg leading-[30px] text-coffee-light">Each area feeds the next. Loss and risk data informs preparedness, preparedness shapes cash and programme decisions, and the data systems hold it all together.</p>
        <nav aria-label="Areas of work" className="mt-7 flex flex-wrap gap-2.5">
          {AREAS.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="rounded-full border border-beige-400 bg-white px-4 py-2.5 text-sm font-medium text-coffee hover:border-dusty-orange">{a.title}</a>
          ))}
        </nav>
      </section>

      {/* Testimonial, top */}
      <Testimonial
        quote="His ethical, risk-informed, and forward-thinking approach makes him an invaluable leader in humanitarian geospatial information technologies and emergency response coordination."
        name="Abdon Trowonou"
        title="Operations Director"
        org="iMMAP Inc. Headquarters"
        pillarColor="#C4703F"
        variant="accent"
      />

      {AREAS.map((a, i) => (
        <section key={a.id} id={a.id} className={`py-10 lg:py-14 ${i % 2 ? 'bg-beige-200/60' : ''}`}>
          <div className="mx-auto grid max-w-6xl gap-6 px-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 className="border-l-4 pl-4 font-serif text-[26px] leading-8 text-coffee lg:text-[32px] lg:leading-[38px]" style={{ borderColor: a.colour }}>{a.title}</h2>
              <p className="mt-4 leading-[26px] text-coffee-light">{a.text}</p>
              <p className="mt-3 text-sm font-semibold leading-5 text-dusty-orange-dark">{a.where}</p>
              {a.id === 'climate' && <Link href="/expertise/climate" className="mt-4 inline-block font-semibold text-dusty-orange-dark underline underline-offset-4">See climate and disaster risk work</Link>}
              {a.id === 'agentic-ai' && <Link href="/innovations" className="mt-4 inline-block font-semibold text-dusty-orange-dark underline underline-offset-4">See the products</Link>}
            </div>
            <div className="rounded-xl border border-beige-300 border-t-4 bg-white p-5 lg:col-span-7 lg:p-7" style={{ borderTopColor: a.colour }}>
              <h3 className="font-serif text-xl text-coffee">What I do</h3>
              <ul className="mt-3 space-y-2.5">
                {a.does.map((d) => <li key={d} className="border-l-2 border-dusty-orange pl-4 leading-6 text-coffee-light">{d}</li>)}
              </ul>
              <h3 className="mt-6 font-serif text-xl text-coffee">Tools and methods</h3>
              <p className="mt-2 leading-6 text-coffee-light">{a.tools.join(', ')}</p>
            </div>
          </div>
        </section>
      ))}

      {/* What Supervisors Say */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-dusty-orange-dark font-semibold mb-3">What Supervisors Say</p>
        </div>
        <TestimonialRow
          testimonials={[
            {
              quote: 'Alex has exceeded expectations as far as CBI is concerned. He has worked tirelessly to ensure a functioning system and trained and supported field staff and finance staff on systems strengthening.',
              name: 'Lauren Pearson',
              title: 'Programme Manager',
              org: 'IOM Bangladesh',
              pillarColor: '#8B3A2F',
            },
            {
              quote: 'His performance consistently demonstrated extraordinary technical ability, leadership, and innovation in support of data-driven cash programming. Alex\'s work reflects not just technical skill but strategic impact at the highest level.',
              name: 'Samson Muradzikwa',
              title: 'Regional Social Policy Advisor (MENA)',
              org: 'UNICEF',
              pillarColor: '#009EDB',
            },
            {
              quote: 'He has demonstrated the capacities required to take on international IM assignments. Alex has significant technical experience and related contribution to the improvement of IM tools and data collection.',
              name: 'Michelle Hsu',
              title: 'Food Security Sector Coordinator',
              org: 'FAO Nigeria',
              pillarColor: '#C4703F',
            },
          ]}
        />
      </section>

      {/* More Testimonials */}
      <section className="pb-16">
        <TestimonialRow
          testimonials={[
            {
              quote: 'Alex consistently operates at the intersection of data, digital innovation and humanitarian emergency operational impact. His work reflects not just technical mastery, but innovation with strategic foresight.',
              name: 'Leslie Parker Odongkara',
              title: 'Coordinator, Food Security & Agriculture Cluster',
              org: 'FAO Afghanistan',
              pillarColor: '#009EDB',
            },
            {
              quote: 'Alex is an invaluable asset to iMMAP Inc., not only in Afghanistan but on a global scale. His exceptional leadership and problem-solving skills have consistently contributed to the success of the organization\'s mission.',
              name: 'Belo Mohammed',
              title: 'Country Representative, Afghanistan',
              org: 'iMMAP Inc.',
              pillarColor: '#009EDB',
            },
            {
              quote: 'He proved to be an invaluable member of the team. Mr. Nwoko is able to work with a high degree of independence and in multicultural environment. He is conscientious and results-oriented.',
              name: 'Rafaelle Robelin',
              title: 'Shelter/NFI & CCCM Sector Coordinator',
              org: 'IOM Nigeria',
              pillarColor: '#7B4B94',
            },
          ]}
        />
      </section>
    </div>
  )
}
