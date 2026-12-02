import { ArrowUp } from 'lucide-react'
import { site, githubUrl } from '../config/site'
import { isSafeUrl } from '../utils/safeUrl'

function Footer() {
  const hasLinkedin = isSafeUrl(site.linkedinUrl)
  const linkClass = 'transition-colors hover:text-fg'

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-fg">{site.name}</p>
          <p className="mt-1">
            &copy; {new Date().getFullYear()}. Built with React, Express and MongoDB.
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub
            </a>
          </li>
          {hasLinkedin && (
            <li>
              <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                LinkedIn
              </a>
            </li>
          )}
          <li>
            <a href="#home" className={`inline-flex items-center gap-1 ${linkClass}`}>
              <ArrowUp size={14} aria-hidden="true" />
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer