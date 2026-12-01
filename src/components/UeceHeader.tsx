import { Link } from '@tanstack/react-router'

export function UeceHeader({ subtitle }: { subtitle?: string }) {
  return (
    <header className="uece-header-bar sticky top-0 z-30 w-full">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <Link to="/" className="group flex min-w-0 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Página inicial — Central Interativa de Experimentos de Física da UECE">
          <img src={`${import.meta.env.BASE_URL}uece-crest.png`} alt="Brasão da Universidade Estadual do Ceará" className="h-11 w-auto shrink-0 object-contain sm:h-12" />
          <span className="h-8 w-px shrink-0 bg-foreground/25" aria-hidden="true" />
          <span className="font-display truncate text-3xl font-bold tracking-[0.06em] text-uece-wordmark transition-colors group-hover:text-primary sm:text-4xl">UECE</span>
          <img src={`${import.meta.env.BASE_URL}simetria-logo.png`} alt="Simetria — Research Laboratory" className="hidden h-11 w-auto max-w-28 object-contain opacity-95 sm:block sm:h-12" />
        </Link>
        {subtitle ? (
          <p className="hidden truncate text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase md:block">{subtitle}</p>
        ) : null}
      </div>
    </header>
  )
}
