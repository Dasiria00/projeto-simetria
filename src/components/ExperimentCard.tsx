import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import type { Experiment } from '@/data/experiments'
import { ExperimentIcon } from './ExperimentIcon'

export function ExperimentCard({ experiment }: { experiment: Experiment }) {
  return (
    <Link to="/experimento/$slug" params={{ slug: experiment.slug }} className="cosmic-glass-card group flex h-full flex-col justify-between rounded-xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-glass-border bg-secondary/70 text-primary">
            <ExperimentIcon icon={experiment.icon} className="h-5 w-5" />
          </div>
          <span className="text-right text-[11px] font-semibold tracking-[0.12em] text-primary/90 uppercase">{experiment.area}</span>
        </div>
        <h2 className="mt-4 text-lg font-semibold leading-snug text-foreground">{experiment.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{experiment.shortDescription}</p>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-glass-border/70 pt-3.5 text-sm font-medium text-primary">
        <span>Explorar experimento</span>
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </Link>
  )
}
