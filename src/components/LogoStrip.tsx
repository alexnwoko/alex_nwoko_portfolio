'use client'

import { Reveal } from './ScrollReveal'

/**
 * Donor logos. Files are in public/logos/strip and come from the
 * organisations' own sites or publications.
 */
export type LogoEntry = { name: string; src: string; width: number; height: number; href?: string; caption?: string }

export const PARTNER_LOGOS: LogoEntry[] = [
  { name: 'USAID', src: '/logos/strip/usaid.svg', width: 512, height: 153, href: 'https://www.usaid.gov' },
  { name: 'UK aid', src: '/logos/strip/ukaid.svg', width: 120, height: 130, href: 'https://www.gov.uk/government/organisations/foreign-commonwealth-development-office' },
  { name: 'European Commission, Humanitarian Aid (ECHO)', src: '/logos/strip/european-commission.svg', width: 240, height: 66, caption: 'Humanitarian Aid (ECHO)', href: 'https://civil-protection-humanitarian-aid.ec.europa.eu/' },
]

function LogoCard({ logo }: { logo: LogoEntry }) {
  const body = (
    <div className="flex h-28 w-full flex-col items-center gap-1.5 justify-center rounded-xl border border-beige-300 bg-white px-5 py-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt={logo.name} width={logo.width} height={logo.height} loading="lazy" className="min-h-0 w-auto max-w-full object-contain" />
      {logo.caption && <span className="text-xs font-medium text-coffee-light">{logo.caption}</span>}
    </div>
  )
  return logo.href ? <a href={logo.href} target="_blank" rel="noopener noreferrer" className="block">{body}</a> : body
}

export default function LogoStrip({
  heading,
  intro,
  logos,
  backgroundClassName = 'bg-beige-100',
}: {
  heading: string
  intro?: string
  logos: LogoEntry[]
  backgroundClassName?: string
}) {
  return (
    <section className={`py-12 lg:py-14 ${backgroundClassName}`}>
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-6 mb-6">
            <h2 className="font-serif text-2xl md:text-3xl text-coffee">{heading}</h2>
            <div className="flex-1 h-px bg-coffee/20" />
          </div>
          {intro && (
            <p className="text-sm md:text-base text-coffee-muted max-w-3xl mb-10">
              {intro}
            </p>
          )}
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {logos.map((logo, i) => (
            <Reveal key={logo.name} index={i} staggerMs={60}>
              <LogoCard logo={logo} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
