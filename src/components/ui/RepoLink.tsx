import type { GalleryProject } from '../../content/gallery'

/** GitHub button for public repos; a plain note for private or unpublished ones. */
export function RepoLink({ project, className = '' }: { project: GalleryProject; className?: string }) {
  if (!project.repo) {
    return <span className={`font-mono text-[11px] uppercase tracking-[0.1em] text-muted ${className}`}>{project.repoNote}</span>
  }
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noreferrer"
      data-cursor-label="Repo"
      aria-label={`${project.title} on GitHub`}
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:border-accent hover:bg-accent hover:text-on-accent ${className}`}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current" aria-hidden>
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.21 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 014 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
      </svg>
      GitHub ↗
    </a>
  )
}
