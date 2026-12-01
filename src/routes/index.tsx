import { createFileRoute } from '@tanstack/react-router'
import { ExperimentCard } from '@/components/ExperimentCard'
import { UeceHeader } from '@/components/UeceHeader'
import { EXPERIMENTS } from '@/data/experiments'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Central Interativa de Experimentos de Física — UECE' },
      { name: 'description', content: 'Explore simulações virtuais interativas de Eletrostática, Circuitos DC, Magnetismo e Indução Eletromagnética na Central de Física da UECE.' },
      { property: 'og:title', content: 'Central Interativa de Experimentos de Física — UECE' },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: Index,
})

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <UeceHeader subtitle="Central Interativa de Experimentos de Física" />
      <main className="relative flex flex-1 flex-col overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}cosmic-black-hole.png)` }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/55 via-background/35 to-background/85 lg:bg-gradient-to-r lg:from-background/80 lg:via-background/35 lg:to-transparent" />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
          <section className="w-full">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary/90 uppercase">Universidade Estadual do Ceará</p>
            <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">Central Interativa de Experimentos de Física</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">Simulações científicas interativas para investigar fenômenos elétricos e magnéticos na prática. Escolha um experimento abaixo para iniciar.</p>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Catálogo de experimentos virtuais">
              {EXPERIMENTS.map((experiment) => <ExperimentCard key={experiment.slug} experiment={experiment} />)}
            </div>
          </section>
          <footer className="mt-10 flex flex-col gap-1.5 border-t border-glass-border/60 pt-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>Universidade Estadual do Ceará (UECE) — Laboratório Virtual de Física</span>
            <span>Simulações por <a href="https://phet.colorado.edu/pt_BR/" target="_blank" rel="noreferrer" className="underline decoration-primary/50 underline-offset-2 transition-colors hover:text-foreground">PhET Interactive Simulations</a> (University of Colorado Boulder)</span>
          </footer>
        </div>
      </main>
    </div>
  )
}


