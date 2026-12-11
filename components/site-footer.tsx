import { BRAND_NAME, SOCIAL_LINKS } from '@/lib/brand'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:px-6">
        <p>
          <span className="font-semibold text-foreground">{BRAND_NAME}</span> · Confort y limpieza
          para tu vehículo.
        </p>
        <nav aria-label="Redes sociales">
          <ul className="flex flex-wrap gap-5">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
