import type { ReactNode } from 'react'

/**
 * Small drawings that explain how each product works. They are built in HTML
 * so the words stay readable on a phone. All names and values are examples.
 */

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <figure className="flex h-full flex-col justify-center">
      {children}
      <figcaption className="mt-5 text-[13px] leading-5 text-white/75">{label}</figcaption>
    </figure>
  )
}

function Down() {
  return (
    <svg viewBox="0 0 24 28" className="mx-auto my-2 h-7 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v22" className="flow-line" />
      <path d="M6 19l6 6 6-6" />
    </svg>
  )
}

/** Agents work, a second agent checks, a person decides. */
export function AgentFlow({ inputs, agents, output, label }: { inputs: string[]; agents: [string, string][]; output: string; label: string }) {
  return (
    <Frame label={label}>
      <div className="text-white">
        <ul className="flex flex-wrap justify-center gap-2">
          {inputs.map((x) => <li key={x} className="rounded border border-white/40 px-3 py-1.5 text-sm">{x}</li>)}
        </ul>
        <Down />
        <ul className="grid grid-cols-2 gap-2">
          {agents.map(([n, t]) => (
            <li key={n} className="rounded-lg bg-white/[0.14] p-3">
              <p className="text-[15px] font-semibold leading-5">{n}</p>
              <p className="mt-0.5 text-[13px] leading-[18px] text-white/85">{t}</p>
            </li>
          ))}
        </ul>
        <Down />
        <p className="rounded-lg bg-[#F2C9A8] px-4 py-3 text-center text-[15px] font-semibold text-coffee">A person reviews and decides</p>
        <Down />
        <p className="rounded-lg bg-white px-4 py-3 text-center text-[15px] font-semibold text-coffee">{output}</p>
      </div>
    </Frame>
  )
}

/** A plain question answered from hazard and exposure layers. */
export function HazardQuery() {
  const shade = [1, 0, 0, 2, 1, 0, 0, 1, 2, 3, 2, 1, 0, 2, 3, 4, 3, 1, 1, 3, 4, 3, 2, 0, 0, 1, 2, 1, 0, 0]
  const fill = ['#F7E6D8', '#F0C7A4', '#E39A66', '#C75F2C', '#8E2F16']
  return (
    <Frame label="Example only. The map and figures are made up to show the idea.">
      <p className="ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-white px-4 py-3 text-[15px] leading-[22px] text-coffee">Show me all districts at high flood risk in the next 72 hours</p>
      <div className="mt-4 rounded-2xl rounded-bl-sm bg-black/25 p-4 text-white">
        <svg viewBox="0 0 330 214" className="w-full" role="img" aria-label="Example map of thirty districts shaded by flood risk, darkest in the centre">
          {shade.map((s, i) => {
            const r = Math.floor(i / 6), c = i % 6
            const x = 29 + c * 50 + (r % 2 ? 25 : 0), y = 27 + r * 40
            const p = [0, 60, 120, 180, 240, 300].map((a) => { const t = ((a - 30) * Math.PI) / 180; return `${(x + 26 * Math.cos(t)).toFixed(1)},${(y + 24 * Math.sin(t)).toFixed(1)}` }).join(' ')
            return <polygon key={i} points={p} fill={fill[s]} stroke={s >= 3 ? '#fff' : '#ffffff55'} strokeWidth={s >= 3 ? 2 : 1} />
          })}
        </svg>
        <p className="mt-3 text-[15px] leading-[22px]">Seven districts are at high risk. Would you like the action checklist for each one?</p>
      </div>
    </Frame>
  )
}

/** Three layers of a reporting platform. */
export function ReportLayers() {
  const rows: [string, string, ReactNode][] = [
    ['Communicate', 'Dashboards and reports for each role', <path key="a" d="M4 30V14M16 30V6M28 30V18M40 30V10" strokeWidth="6" />],
    ['Analyse', 'Gaps, overlaps and trends across partners', <path key="b" d="M3 28l12-10 10 6L43 6" strokeWidth="3" />],
    ['Collect', 'Forms that work offline and sync later', <path key="c" d="M8 5h30v26H8zM14 13h18M14 20h12" strokeWidth="3" />],
  ]
  return (
    <Frame label="Data enters at the bottom and leaves as something a team can use.">
      <ul className="space-y-2 text-white">
        {rows.map(([n, t, d], i) => (
          <li key={n} className="flex items-center gap-4 rounded-lg p-4" style={{ background: `rgba(255,255,255,${0.26 - i * 0.07})`, marginInline: `${(2 - i) * 5}%` }}>
            <svg viewBox="0 0 46 34" className="h-9 w-12 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
            <span><span className="block text-[17px] font-semibold leading-6">{n}</span><span className="block text-sm leading-5 text-white/85">{t}</span></span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/** Two agency lists become one, with the shared household counted once. */
export function CashMatch() {
  const list = (n: string, ids: string[]) => (
    <div className="rounded-lg bg-white/[0.14] p-3">
      <p className="text-[15px] font-semibold">{n}</p>
      <ul className="mt-2 space-y-1.5 text-sm">
        {ids.map((x) => <li key={x} className={`rounded px-2 py-1.5 ${x === 'HH-204' ? 'bg-[#F2C9A8] font-semibold text-coffee' : 'bg-white/[0.12]'}`}>{x}</li>)}
      </ul>
    </div>
  )
  return (
    <Frame label="Example household codes. The highlighted household is on both lists, so it is counted once.">
      <div className="text-white">
        <div className="grid grid-cols-2 gap-3">{list('Agency A', ['HH-118', 'HH-204', 'HH-231'])}{list('Agency B', ['HH-204', 'HH-377', 'HH-409'])}</div>
        <Down />
        <div className="rounded-lg bg-white p-4 text-coffee">
          <p className="text-[15px] font-semibold">One shared list, five households</p>
          <ul className="mt-2 flex flex-wrap gap-1.5 text-sm">{['HH-118', 'HH-204', 'HH-231', 'HH-377', 'HH-409'].map((x) => <li key={x} className={`rounded px-2 py-1 ${x === 'HH-204' ? 'bg-[#F2C9A8] font-semibold' : 'bg-beige-200'}`}>{x}</li>)}</ul>
        </div>
      </div>
    </Frame>
  )
}

/** Partner surveys read against the same questions. */
export function PdmGrid() {
  const q = ['Who was reached', 'Was the amount enough', 'What changed at home', 'Who was left out']
  return (
    <Frame label="Every partner answers the same questions, so results can be compared and added up.">
      <table className="w-full border-separate border-spacing-1 text-left text-white">
        <thead><tr><th className="pb-1 text-sm font-semibold">Question</th>{['A', 'B', 'C', 'D'].map((p) => <th key={p} className="pb-1 text-center text-sm font-semibold"><span className="sr-only">Partner </span>{p}</th>)}</tr></thead>
        <tbody>{q.map((x) => <tr key={x}><th scope="row" className="rounded bg-white/[0.14] px-3 py-3 text-[15px] font-normal leading-5">{x}</th>{['A', 'B', 'C', 'D'].map((p) => <td key={p} className="rounded bg-white/[0.14] text-center"><svg viewBox="0 0 20 20" className="mx-auto h-5 w-5" fill="none" stroke="#F2C9A8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Answered"><path d="M4 10.5l4 4 8-9" /></svg></td>)}</tr>)}</tbody>
        <tfoot><tr><td colSpan={5} className="rounded bg-white px-3 py-3 text-center text-[15px] font-semibold text-coffee">One joint finding for the Cash Working Group</td></tr></tfoot>
      </table>
    </Frame>
  )
}
