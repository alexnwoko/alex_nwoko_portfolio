import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: { absolute: 'Founder Journey · Humanitarian Data to Africa\'s Markets — Alex Nwoko' },
  description:
    'From humanitarian systems architect to tech founder building platforms that digitise Africa\'s informal economies. The story of Vendoh and MAKKET.',
  alternates: { canonical: 'https://alexnwoko.com/founder-journey' },
}

const LESSONS: { lesson: string; field: string; product: string; where: string }[] = [
  { lesson: 'Trust is infrastructure', field: 'We built verification, community feedback and accountability into response systems, because trust decided whether people would take part.', product: 'Seller checks in Makket and escrow-protected payments in Vendoh, from day one.', where: 'Vendoh and Makket' },
  { lesson: 'Voice before text', field: 'Humanitarian operations in Nigeria taught me that voice is how most people prefer to communicate.', product: 'You speak to Vendoh, in Nigerian English or Pidgin. Voice is the main way in, not an extra.', where: 'Vendoh' },
  { lesson: 'Density before breadth', field: 'You do not cover a whole country on day one. You prove the model in one area, measure it, then grow.', product: 'Start in Lagos, get it right, then move to Abuja and Port Harcourt.', where: 'Vendoh and Makket' },
  { lesson: 'Design for the constraint', field: 'Our systems had to work on 2G networks, basic phones and unreliable power.', product: 'Works offline first, uses little data, and keeps every screen simple.', where: 'Vendoh and Makket' },
]

export default function FounderJourneyPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1F140A] via-[#3D2B1F] to-[#5C3317] text-white">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-6 pt-28 lg:grid-cols-12 lg:gap-12 lg:pt-32">
          <div className="pb-4 lg:col-span-7 lg:pb-20">
            <h1 className="font-serif text-[42px] leading-[46px] !text-white lg:text-[72px] lg:leading-[74px]">From crisis data to African commerce</h1>
            <p className="mt-6 max-w-xl text-lg leading-[30px] text-white/85">Fragmented information, broken trust and invisible supply chains. I spent a decade solving those problems in humanitarian response. Then I saw the same problems in Africa&rsquo;s informal markets.</p>
            <p className="mt-4 max-w-xl text-lg leading-[30px] text-white/85">That became Vendoh and Makket.</p>
          </div>
          <div className="lg:col-span-5">
            <Image src="/images/alex-nwoko-casual.jpg" alt="Alex Nwoko" width={900} height={1100} priority sizes="(max-width: 1024px) 100vw, 440px" className="mx-auto h-[380px] w-full rounded-t-2xl object-cover object-top lg:h-[560px]" />
          </div>
        </div>
      </section>

      <section className="bg-beige-50 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="max-w-3xl font-serif text-[34px] leading-[39px] text-coffee lg:text-[48px] lg:leading-[53px]">What the field taught me, and what it became</h2>
          <div className="mt-10 hidden grid-cols-[1fr_72px_1fr] text-sm font-semibold text-dusty-orange-dark lg:grid"><p>In humanitarian response</p><span /><p>In the products</p></div>
          <ol className="mt-6 space-y-5 lg:mt-3">
            {LESSONS.map((l) => (
              <li key={l.lesson} className="grid items-stretch lg:grid-cols-[1fr_72px_1fr]">
                <div className="rounded-xl border border-beige-400 bg-white p-6 lg:p-8">
                  <h3 className="font-serif text-2xl leading-[30px] text-coffee lg:text-[28px] lg:leading-[34px]">{l.lesson}</h3>
                  <p className="mt-2 leading-[26px] text-coffee-light">{l.field}</p>
                </div>
                <svg viewBox="0 0 72 24" className="mx-auto my-1 h-6 w-[72px] rotate-90 self-center text-dusty-orange lg:my-0 lg:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 12h56" className="flow-line" /><path d="M56 5l8 7-8 7" /></svg>
                <div className="flex flex-col justify-center rounded-xl bg-coffee p-6 text-white lg:p-8">
                  <p className="text-lg leading-[28px]">{l.product}</p>
                  <p className="mt-2 text-sm font-semibold text-[#F2B98C]">{l.where}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="vendoh" className="scroll-mt-16 overflow-hidden bg-[#EFEAF8]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-14 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <Image src="/logos/vendoh-logo.png" alt="Vendoh" width={808} height={266} className="h-auto w-44 lg:w-56" />
            <h2 className="mt-6 font-serif text-[34px] leading-[39px] !text-[#2A1F5C] lg:text-[48px] lg:leading-[53px]">Say what you need. Find someone nearby.</h2>
            <p className="mt-5 max-w-lg text-lg leading-[30px] text-[#3B3357]">A voice-first marketplace for everyday services in Nigeria, from plumbing to party catering. Anyone can be a client, a vendor, or both.</p>
            <dl className="mt-7 grid max-w-lg grid-cols-3 gap-4 text-[#2A1F5C]">
              {[['321+', 'services listed'], ['13', 'categories'], ['2', 'voice languages']].map(([n, t]) => <div key={t} className="flex flex-col-reverse justify-end"><dt className="text-sm leading-5">{t}</dt><dd className="font-serif text-3xl lg:text-4xl">{n}</dd></div>)}
            </dl>
            <p className="mt-7 font-semibold text-[#2A1F5C]">In development. The waitlist is open.</p>
            <a href="https://www.vendoh.io/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-12 items-center rounded-lg bg-[#2A1F5C] px-7 font-semibold text-white">Visit Vendoh</a>
          </div>
          <figure><Image src="/ventures/vendoh-app.jpg" alt="Two Vendoh app screens: a list of nearby vendors, and a vendor dashboard" width={1200} height={1220} sizes="(max-width: 1024px) 100vw, 540px" className="mx-auto h-auto w-full max-w-[540px]" /><figcaption className="mt-2 text-center text-sm text-[#3B3357]">App design preview with sample data</figcaption></figure>
        </div>
      </section>

      <section id="makket" className="scroll-mt-16 overflow-hidden bg-[#1B4D22] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <figure className="order-2 lg:order-1"><Image src="/ventures/makket-app.png" alt="Makket app screen listing nearby market sellers, their market and distance" width={558} height={1164} sizes="300px" className="mx-auto h-auto w-[250px] rounded-[38px] lg:w-[300px]" /><figcaption className="mt-4 text-center text-sm text-white/80">App design preview with sample data</figcaption></figure>
          <div className="order-1 lg:order-2">
            <p className="inline-block rounded-lg bg-white px-4 py-3"><Image src="/logos/makket-logo.png" alt="Makket" width={1200} height={205} className="h-auto w-44 lg:w-52" /></p>
            <h2 className="mt-6 font-serif text-[34px] leading-[39px] !text-white lg:text-[48px] lg:leading-[53px]">Nigeria&rsquo;s physical markets, searchable from a phone</h2>
            <p className="mt-5 max-w-lg text-lg leading-[30px] text-white/90">Most online shops try to replace the market. Makket helps the traders who are already there to be found, trusted and paid.</p>
            <dl className="mt-7 grid max-w-lg grid-cols-3 gap-4">
              {[['300+', 'markets mapped'], ['13', 'product categories'], ['3', 'launch cities']].map(([n, t]) => <div key={t} className="flex flex-col-reverse justify-end"><dt className="text-sm leading-5">{t}</dt><dd className="font-serif text-3xl lg:text-4xl">{n}</dd></div>)}
            </dl>
            <p className="mt-7 font-semibold">In development. The waitlist is open.</p>
            <a href="https://www.makket.io/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-12 items-center rounded-lg bg-white px-7 font-semibold text-[#1B4D22]">Visit Makket</a>
          </div>
        </div>
      </section>

      <section className="bg-beige-200 py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-12 lg:gap-14">
          <h2 className="font-serif text-[34px] leading-[39px] text-coffee lg:col-span-6 lg:text-[48px] lg:leading-[53px]">Built for the world as it is, not as we wish it were</h2>
          <div className="space-y-5 text-lg leading-[30px] text-coffee-light lg:col-span-6">
            <p>Most tech products for African markets copy Western ones. They assume formal addresses, stable internet, digital payment accounts and fixed prices. When they fail, it is not because traders do not want to go digital. The product was built for different conditions.</p>
            <p>I built systems where power and networks were unreliable, and where trust had to be earned. The mapping tools that show disaster risk can also show where trade happens. The controls that protect cash transfers can protect a payment between two strangers.</p>
            <p>I want African commerce to be visible, trusted and efficient, starting with Nigeria.</p>
            <p className="flex flex-col gap-3 pt-3 sm:flex-row"><Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-lg bg-gradient-to-r from-dusty-orange-dark to-darkred px-7 text-base font-semibold text-white">Contact me</Link><Link href="/blog/from-humanitarian-data-to-digitising-africas-markets" className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-coffee/30 px-7 text-base font-semibold text-coffee">Read the longer story</Link></p>
          </div>
        </div>
      </section>
    </div>
  )
}
