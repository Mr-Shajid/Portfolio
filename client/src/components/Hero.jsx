import { ArrowUpRight, Download } from 'lucide-react'
import { site, githubUrl } from '../config/site'

function Hero() {
  const primaryButton =
    'inline-flex h-11 items-center justify-center rounded-md bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-85'
  const secondaryButton =
    'inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line px-6 text-sm font-medium transition-colors hover:bg-surface'

  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] scroll-mt-16 items-center border-b border-line py-20"
    >
      {/* Faint dotted grid. Decorative only, so hidden from screen readers. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(var(--line) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
        }}
      />

      <div className="relative max-w-3xl">
        {site.availability && (
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-fg" />
            {site.availability}
          </p>
        )}

        <h1
          className="animate-fade-up mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ animationDelay: '80ms' }}
        >
          {site.headline}
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-muted"
          style={{ animationDelay: '160ms' }}
        >
          {site.intro}
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
          style={{ animationDelay: '240ms' }}
        >
          <a href="#projects" className={primaryButton}>
            View Projects
          </a>

          {site.resumeAvailable ? (
            <a href={site.resumeFile} download className={secondaryButton}>
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          ) : (
            <span
              aria-disabled="true"
              className={`${secondaryButton} cursor-not-allowed opacity-50 hover:bg-transparent`}
            >
              CV coming soon
            </span>
          )}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1 px-2 text-sm text-muted transition-colors hover:text-fg"
          >
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        {site.heroStack?.length > 0 && (
          <div
            className="animate-fade-up mt-12 border-t border-line pt-6"
            style={{ animationDelay: '320ms' }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Working with
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.heroStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

export default Hero