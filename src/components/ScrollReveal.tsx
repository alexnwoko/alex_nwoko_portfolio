import type { ReactNode } from 'react'

export function Reveal({
  children,
  className = '',
}: {
  children: ReactNode
  index?: number
  staggerMs?: number
  className?: string
}) {
  return <div className={className}>{children}</div>
}
