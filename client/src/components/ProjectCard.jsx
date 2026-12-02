import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { isSafeUrl } from '../utils/safeUrl'

function ProjectCard({ project, index = 0 }) {
  
  const [imageFailed, setImageFailed] = useState(false)

  const hasImage = isSafeUrl(project.imageUrl) && !imageFailed
  const hasCode = isSafeUrl(project.githubUrl)
  const hasDemo = isSafeUrl(project.liveUrl)
  const number = String(index + 1).padStart(2, '0')

  const linkClass =
    'inline-flex items-center gap-1 text-sm font-medium transition-opacity hover:opacity-70'
  const unavailableClass = 'text-sm text-muted'

  return (
    <article className="group flex flex-col border border-line bg-bg p-6 transition duration-200 hover:-translate-y-0.5 hover:border-fg motion-reduce:transform-none">
      <div className="relative mb-5 aspect-video w-full overflow-hidden border border-line bg-surface">
        {hasImage ? (
          <img
            src={project.imageUrl}
            alt={`Screenshot of ${project.title}`}
            // The first two cards are near the top of the section, so load them now
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center"
            style={{
              backgroundImage: 'radial-gradient(var(--line) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          >
            <span className="bg-surface px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted">
              {project.category}
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 bg-bg px-1.5 py-0.5 font-mono text-xs text-muted">
          {number}
        </span>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {project.category}
        </p>
        {project.featured && (
          <span className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted">
            Featured
          </span>
        )}
      </div>

      <h3 className="mt-3 break-words text-lg font-semibold tracking-tight">
        {project.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

      {project.problemStatement && (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          <span className="font-medium text-fg">Problem: </span>
          {project.problemStatement}
        </p>
      )}

      {project.features.length > 0 && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      {/* mt-auto pushes the links to the bottom so all cards line up */}
      <div className="mt-auto flex items-center gap-6 pt-6">
        {hasCode ? (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            View Code
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : (
          <span className={unavailableClass}>Code unavailable</span>
        )}

        {hasDemo ? (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Live Demo
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : (
          <span className={unavailableClass}>Demo unavailable</span>
        )}
      </div>
    </article>
  )
}

export default ProjectCard