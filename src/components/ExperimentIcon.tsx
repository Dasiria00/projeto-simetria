import { Atom, Cpu, Magnet, Zap } from 'lucide-react'
import type { ExperimentIconKey } from '@/data/experiments'

export function ExperimentIcon({ icon, className = 'h-5 w-5' }: { icon: ExperimentIconKey; className?: string }) {
  switch (icon) {
    case 'charges': return <Atom className={className} aria-hidden="true" />
    case 'circuit': return <Cpu className={className} aria-hidden="true" />
    case 'magnet': return <Magnet className={className} aria-hidden="true" />
    case 'generator': return <Zap className={className} aria-hidden="true" />
  }
}
