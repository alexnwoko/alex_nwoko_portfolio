import Link from 'next/link'

const FIGURES = [
  { figure: '85', label: 'countries', text: 'In scope for the migration of legacy disaster loss records.' },
  { figure: '79', label: 'hazard types', text: 'Linked in cascade chains I built using the Hazard Information Profiles, to improve early warning.' },
]
const WORK = [
  { lead: 'Methodology and product design', text: 'I bring disaster risk and data expertise to the DELTA product team: the methods, the functional requirements, the Analysis page and the Geoportal.' },
  { lead: 'Analytics and data modelling', text: 'I support the DELTA and Sendai Framework Monitor teams on the data model, the analytical reporting module and the dashboards.' },
  { lead: 'Agentic AI delivery', text: 'I designed and run a multi-agent workflow for data migration, analytics, geospatial work and system integration, with human approval, evidence logs and automated tests.' },
  { lead: 'Rollout and Sendai reporting', text: 'I support the rollout across countries, and coordinate data collection and analysis to speed up Sendai Framework and SDG indicator reporting.' },
  { lead: 'National systems', text: 'I run data maturity and data quality assessments, and help governments with system connection, data migration and interoperability.' },
  { lead: 'Technical bridge and training', text: 'I link the UNDRR data team, Regional Offices and governments, and support the Sendai Framework Academy with e-learning, webinars and training of trainers.' },
]

export default function DeltaAtUNDRR() {
  return (
    <section className="bg-gradient-to-br from-[#1F140A] via-[#3D2B1F] to-[#5C3317] text-white">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-3 text-[13px] font-semibold text-dusty-orange-light">Current role, Bonn</p>
            <h2 className="mb-4 font-serif text-3xl !text-white md:text-[40px] md:leading-[46px]">DELTA Resilience at UNDRR</h2>
            <p className="text-lg leading-[30px] text-white/85">
              DELTA Resilience is UNDRR&rsquo;s system for tracking disaster losses and damages. I bring the disaster risk
              perspective to its design and rollout, so that countries can use their own loss records as evidence for climate
              action, early warning, emergency response and recovery.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-5">
            {FIGURES.map((c) => (
              <div key={c.label} className="flex flex-col rounded-xl border border-white/15 bg-white/5 p-4 md:p-6">
                <div className="font-serif text-[44px] leading-[48px] text-white md:text-[56px] md:leading-[60px]">{c.figure}</div>
                <div className="mt-1 text-sm font-semibold text-[#E8A878]">{c.label}</div>
                <p className="mt-2 text-[15px] leading-[22px] text-white/80">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
        <ul className="mt-8 grid gap-x-8 gap-y-6 border-t border-white/15 pt-8 md:grid-cols-2 lg:grid-cols-3">
          {WORK.map((w) => (
            <li key={w.lead}>
              <h3 className="text-[17px] font-semibold leading-6 !text-white">{w.lead}</h3>
              <p className="mt-1 text-[15px] leading-6 text-white/80">{w.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/projects" className="mt-8 inline-block font-semibold text-dusty-orange-light hover:text-white">See the DELTA project</Link>
      </div>
    </section>
  )
}
