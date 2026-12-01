import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, BookOpen, Compass, ExternalLink, Eye, Maximize2, Minimize2, Sparkles } from 'lucide-react'
import { ExperimentIcon } from '@/components/ExperimentIcon'
import { UeceHeader } from '@/components/UeceHeader'
import { getExperimentBySlug } from '@/data/experiments'

export const Route = createFileRoute('/experimento/$slug')({
  head: ({ params }) => {
    const experiment = getExperimentBySlug(params.slug)
    return {
      meta: [
        { title: experiment ? `${experiment.title} — Central de Física UECE` : 'Experimento não encontrado — Central de Física UECE' },
        { name: 'description', content: experiment?.shortDescription ?? 'O experimento solicitado não está disponível no catálogo da Central de Física da UECE.' },
      ],
    }
  },
  component: ExperimentPage,
})

function ExperimentPage() {
  const { slug } = Route.useParams()
  const experiment = getExperimentBySlug(slug)
  const simContainerRef = useRef<HTMLDivElement | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(document.fullscreenElement === simContainerRef.current)
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const toggleFullscreen = async () => {
    const container = simContainerRef.current
    if (!container) return
    if (document.fullscreenElement === container) {
      await document.exitFullscreen()
    } else if (container.requestFullscreen) {
      await container.requestFullscreen()
    }
  }

  if (!experiment) {
    return (
      <div className="flex min-h-screen flex-col bg-lab-surface text-lab-foreground">
        <UeceHeader subtitle="Central Interativa de Experimentos de Física" />
        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <h1 className="font-display text-3xl font-bold text-lab-foreground">Experimento não encontrado</h1>
          <p className="mt-2 text-base text-lab-muted">O experimento que você procurou não está no catálogo atual.</p>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-uece-navy px-4 py-2.5 text-sm font-medium text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar ao catálogo
          </Link>
        </main>
      </div>
    )
  }

  const { guide } = experiment

  return (
    <div className="flex min-h-screen flex-col bg-lab-surface text-lab-foreground">
      <UeceHeader subtitle={experiment.area} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
          <Link to="/" className="inline-flex w-fit items-center gap-2 rounded-lg border border-lab-border bg-lab-card px-3.5 py-2 text-sm font-medium text-lab-foreground shadow-xs hover:bg-lab-accent-soft">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" /><span>Voltar ao catálogo</span>
          </Link>
          <span className="truncate rounded-full bg-lab-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-lab-accent">{experiment.area}</span>
        </div>

        <div className="mt-5 flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lab-accent-soft text-lab-accent">
            <ExperimentIcon icon={experiment.icon} className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-bold leading-tight text-lab-foreground sm:text-4xl">{experiment.title}</h1>
            <p className="mt-1.5 max-w-3xl text-base leading-relaxed text-lab-muted">{guide.objective}</p>
          </div>
        </div>

        <section aria-label={`Simulador interativo: ${experiment.title}`} ref={simContainerRef} className="mt-6 overflow-hidden rounded-2xl border border-lab-border bg-background shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-uece-navy px-4 py-2.5 text-foreground">
            <span className="text-xs font-medium tracking-wide text-muted-foreground">Simulação interativa HTML5 — interaja diretamente abaixo</span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={toggleFullscreen} className="inline-flex items-center gap-1.5 rounded-md border border-glass-border bg-secondary/80 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-accent">
                {isFullscreen ? <><Minimize2 className="h-3.5 w-3.5" aria-hidden="true" /><span>Sair da tela cheia</span></> : <><Maximize2 className="h-3.5 w-3.5" aria-hidden="true" /><span>Tela cheia</span></>}
              </button>
              <a href={experiment.embedUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-glass-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground" title="Abrir simulação em nova aba">
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /><span className="hidden sm:inline">Nova aba</span>
              </a>
            </div>
          </div>
          <div className={isFullscreen ? 'relative h-[calc(100vh-46px)] w-full bg-background' : 'relative aspect-[16/10] min-h-[440px] max-h-[760px] w-full bg-background sm:min-h-[520px]'}>
            <iframe key={experiment.slug} src={experiment.embedUrl} title={`Simulação interativa: ${experiment.title}`} className="h-full w-full border-0" allowFullScreen />
          </div>
        </section>

        <section aria-label="Guia didático do experimento" className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article className="rounded-xl border border-lab-border bg-lab-card p-6">
            <div className="flex items-center gap-2.5 text-lab-accent"><BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" /><h2 className="text-lg font-semibold text-lab-foreground">O que está acontecendo?</h2></div>
            <p className="mt-3 text-sm leading-relaxed text-lab-muted">{guide.phenomenon}</p>
            <div className="mt-5 rounded-lg bg-lab-accent-soft p-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-lab-accent uppercase"><Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" /><span>Princípio físico demonstrado</span></div>
              <p className="mt-1.5 text-sm leading-relaxed text-lab-foreground">{guide.physicalPrinciple}</p>
            </div>
          </article>
          <article className="rounded-xl border border-lab-border bg-lab-card p-6">
            <div className="flex items-center gap-2.5 text-lab-accent"><Compass className="h-5 w-5 shrink-0" aria-hidden="true" /><h2 className="text-lg font-semibold text-lab-foreground">Como brincar e experimentar</h2></div>
            <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-lab-muted">
              {guide.howToUse.map((step, index) => (
                <li key={step} className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lab-accent-soft text-xs font-bold text-lab-accent">{index + 1}</span><span>{step}</span></li>
              ))}
            </ol>
          </article>
          <article className="rounded-xl border border-lab-border bg-lab-card p-6 lg:col-span-2">
            <div className="flex items-center gap-2.5 text-lab-accent"><Eye className="h-5 w-5 shrink-0" aria-hidden="true" /><h2 className="text-lg font-semibold text-lab-foreground">O que observar na simulação</h2></div>
            <ul className="mt-3 grid grid-cols-1 gap-3 text-sm leading-relaxed text-lab-muted md:grid-cols-3">
              {guide.whatToObserve.map((item) => <li key={item} className="rounded-lg border border-lab-border bg-lab-surface p-3.5 text-lab-foreground">{item}</li>)}
            </ul>
          </article>
        </section>

        <footer className="mt-8 flex flex-col gap-2 rounded-xl border border-lab-border bg-lab-card px-5 py-4 text-xs text-lab-muted sm:flex-row sm:items-center sm:justify-between">
          <div><strong className="font-semibold text-lab-foreground">Créditos da simulação:</strong> {experiment.sourceCredit}. Licenciado sob <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" target="_blank" rel="noreferrer" className="text-lab-accent underline underline-offset-2">CC BY 4.0</a>.</div>
          <a href={experiment.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 font-medium text-lab-accent underline underline-offset-2"><span>Página oficial no PhET</span><ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></a>
        </footer>
      </main>
    </div>
  )
}
