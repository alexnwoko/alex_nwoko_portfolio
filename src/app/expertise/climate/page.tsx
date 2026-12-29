import Link from 'next/link'
import Image from 'next/image'
const results = [
  ['UNDRR, Bonn, since 2026', "Disaster loss data migration", 'Migration of legacy disaster loss records into the DELTA Resilience data model.'],
  ['IOM Nigeria, 2017 to 2018', 'Risk mapping before the rainy season', 'Mapped disaster risk and supported seasonal contingency planning for the shelter and camp management sectors in north-east Nigeria.'],
  ['iMMAP Afghanistan, 2022 to 2025', 'One place for hazard data', 'Led development of the Humanitarian Spatial Data Center, a multi-hazard analysis platform, and helped define early triggers through an OCHA-led inter-agency task force.'],
]
const samples = [
  ['/work-samples/afg-flood-risk-forecast-apr2024.png', '10-day flood risk forecast', 'iMMAP Afghanistan, April 2024'],
  ['/work-samples/afg-drought-stress-jul2022.png', 'Drought stress map', 'iMMAP Afghanistan, July 2022'],
  ['/work-samples/afg-avalanche-risk-exposure.png', 'Avalanche risk exposure map', 'iMMAP Afghanistan'],
]
const certs = ['Disaster Risk Reduction Financing, UNDRR (2026)', 'Anticipatory Action Simulation Exercise, RedR UK (2024)', 'Disaster Displacement, NRC, Platform on Disaster Displacement and UNDRR (2024)']
const reads = ['Disasters as Multiple Event Chains: Rethinking the Early Action Window for Preventable Losses and Damages', 'Anticipatory Action and the Data Evidence: Why Waiting Is No Longer Caution']
const early = [
  ['Witch Fire hazard assessment', 'MSc work, Durham University', 'https://www.scribd.com/document/424908753/The-Witch-Fire-Hazard-Assessment-Report'],
  ['Social vulnerability index for extreme temperature in Newcastle', 'Research with Newcastle City Council, 2016', 'https://www.slideshare.net/slideshow/developing-social-vulnerability-index-for-newcastle-extreme-temperature-risk/72974662'],
]
const shell = 'max-w-6xl mx-auto px-6'
const btn = 'inline-flex items-center justify-center h-12 px-7 rounded-lg text-[15px] font-semibold'
export default function Page() {
  return (
    <main className="text-[#5C4033]">
      <section className={`${shell} pt-24 md:pt-32 pb-14 md:pb-16`}>
        <p className="text-sm mb-6"><Link href="/expertise" className="underline underline-offset-4">Expertise</Link> / Climate and disaster risk</p>
        <h1 className="font-serif text-[34px] leading-10 md:text-5xl md:leading-[54px] text-[#3D2B1F] mb-5">Climate and disaster risk</h1>
        <p className="text-lg md:text-xl leading-7 md:leading-8 max-w-[720px] mb-8">I turn hazard, exposure and disaster loss data into information that governments and aid agencies can act on.</p>
        <div className="flex flex-col sm:flex-row gap-3"><a href="#samples" className={`${btn} text-white bg-gradient-to-r from-[#C4703F] to-[#8B3A2F]`}>See work samples</a><Link href="/contact" className={`${btn} border-2 border-[#3D2B1F]/30 text-[#3D2B1F]`}>Contact me</Link></div>
      </section>
      <section className={`${shell} pb-14 md:pb-20`}>
        <h2 className="font-serif text-3xl text-[#3D2B1F] mb-7">Results</h2>
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">{results.map(([o, t, x]) => <article key={t} className="bg-white border border-[#E5DDD2] border-t-4 border-t-[#C4703F] rounded-xl p-6 md:p-7"><p className="text-sm font-semibold text-[#A45E33] mb-2">{o}</p><h3 className="font-serif text-2xl leading-[30px] text-[#3D2B1F] mb-3">{t}</h3><p className="leading-[26px]">{x}</p></article>)}</div>
      </section>
      <section id="samples" className="bg-[#F5F1EB] py-14 md:py-20"><div className={shell}>
        <h2 className="font-serif text-3xl text-[#3D2B1F] mb-7">Work samples</h2>
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto snap-x">{samples.map(([s, t, d]) => <figure key={t} className="shrink-0 w-[290px] md:w-auto snap-start"><div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#E5DDD2] bg-white"><Image src={s} alt={`${t}, ${d}`} fill sizes="352px" className="object-cover object-top" /></div><figcaption className="mt-3"><span className="block font-semibold text-[#3D2B1F]">{t}</span><span className="text-sm">{d}</span></figcaption></figure>)}</div>
        <p className="text-sm mt-6">Team products from the USAID/BHA-funded programme I coordinated.</p>
      </div></section>
      <section className={`${shell} py-14 md:py-20`}><h2 className="font-serif text-3xl text-[#3D2B1F] mb-7">Training and further reading</h2>
        <div className="grid md:grid-cols-2 gap-10 md:gap-6">{([['Certificates', certs], ['Articles', reads]] as [string, string[]][]).map(([h, l]) => <div key={h}><h3 className="font-semibold text-lg text-[#3D2B1F] mb-2">{h}</h3><ul className="divide-y divide-[#E5DDD2]">{l.map(i => <li key={i} className="py-4 leading-[26px]">{i}</li>)}</ul></div>)}</div>
        <h3 className="mt-10 mb-2 text-lg font-semibold text-[#3D2B1F]">Early research</h3>
        <ul className="divide-y divide-[#E5DDD2]">{early.map(([t, d, u]) => <li key={u} className="py-4 leading-[26px]"><a href={u} target="_blank" rel="noopener noreferrer" className="font-medium text-[#A45E33] underline underline-offset-4">{t}</a><br />{d}</li>)}</ul>
      </section>
      <section className="bg-[#3D2B1F] text-white py-16"><div className={shell}><h2 className="font-serif text-3xl mb-3 !text-white">Hiring for climate or disaster risk data?</h2><p className="mb-7 text-white/85">Tell me about the role or project.</p><Link href="/contact" className={`${btn} bg-gradient-to-r from-[#C4703F] to-[#8B3A2F]`}>Contact me</Link></div></section>
    </main>
  )
}
