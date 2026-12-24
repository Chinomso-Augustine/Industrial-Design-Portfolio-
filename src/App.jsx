import { useEffect, useRef, useState } from 'react'
import { aboutPhotography, aboutPhotos, profile, projects } from './content'
import { about, home, projectPath, publishedProjects } from './pages'
import RhinoModel from './components/RhinoModel'

function Navigation({ active }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    const closeOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className="site-header" data-menu-open={menuOpen}>
      <nav id="site-navigation" className="site-nav" aria-label="Main navigation">
        <a href={home.path} aria-current={active === 'work' ? 'page' : undefined} onClick={() => setMenuOpen(false)}>Work</a>
        <a href={about.path} aria-current={active === 'about' ? 'page' : undefined} onClick={() => setMenuOpen(false)}>About</a>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" aria-label="Resume (PDF, opens in a new tab)" onClick={() => setMenuOpen(false)}>Resume</a>
      </nav>
      <a className="site-name" href={home.path} aria-label={`${profile.name}, home`} onClick={() => setMenuOpen(false)}>{profile.name}</a>
      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
    </header>
  )
}

function Footer() {
  function backToTop(event) {
    event.preventDefault()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
    document.querySelector('.site-name')?.focus({ preventScroll: true })
  }

  return (
    <footer className="site-footer">
      <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
      <a href={`mailto:${profile.email}`}>Get in touch <span aria-hidden="true">↗</span></a>
      <a href="#top" onClick={backToTop}>Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  )
}

function Photo({ photo, onOpen, className = '', eager = false }) {
  function openPreview(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onOpen()
  }

  return (
    <figure className={`photo ${className}`}>
      <a className="photo-button" href={photo.src} aria-label={`Enlarge: ${photo.alt}`} onClick={openPreview}>
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span className="photo-enlarge" aria-hidden="true">↗</span>
      </a>
      {photo.caption && <figcaption className="photo-caption">{photo.caption}</figcaption>}
    </figure>
  )
}

function Placeholder({ index }) {
  const number = String(index + 1).padStart(2, '0')
  return (
    <article className="project-placeholder" aria-label={`Project ${number}, coming soon`}>
      <div className="placeholder-image" aria-hidden="true">
        <span className="placeholder-number">{number}</span>
        <span className="placeholder-mark"><i /><i /></span>
        <span className="placeholder-label">A project in the making</span>
      </div>
      <div className="project-caption"><h2>Project {number}</h2><span>Coming soon</span></div>
    </article>
  )
}

function ProjectCard({ project, index }) {
  const number = String(index + 1).padStart(2, '0')
  const preview = (
    <>
      <div className="project-cover">
        {project.cover ? <img src={project.cover} alt={project.coverAlt || project.title} style={{ objectPosition: project.coverPosition }} loading="lazy" decoding="async" /> : <span className="cover-pending">Images coming soon</span>}
        <span className="project-card-number" aria-hidden="true">{number}</span>
        {!project.upcoming && <span className="project-open" aria-hidden="true">View project ↗</span>}
      </div>
      <div className="project-caption">
        <h2>{project.title}</h2>
        <span>{project.upcoming ? 'Coming soon' : project.category}</span>
      </div>
    </>
  )

  return (
    <article className="project-card" data-project-slot={index + 1} aria-label={`Project ${number}: ${project.title}`}>
      {project.upcoming ? preview : <a className="project-link" href={projectPath(project)}>{preview}</a>}
    </article>
  )
}

function Work() {
  const numberedProjects = projects.filter((project) => Number.isInteger(project.slot) && project.slot > 0)
  const slots = Array.from({ length: Math.max(6, projects.length, ...numberedProjects.map((project) => project.slot)) }, () => null)
  const placed = new Set()
  numberedProjects.forEach((project) => {
    if (!slots[project.slot - 1]) {
      slots[project.slot - 1] = project
      placed.add(project)
    }
  })
  projects.filter((project) => !placed.has(project)).forEach((project) => { slots[slots.indexOf(null)] = project })

  return (
    <section className="work-page" aria-labelledby="work-title">
      <div className="work-intro">
        <h1 id="work-title">{profile.discipline}</h1>
        <p>{projects.length ? 'Selected work' : 'Selected work, coming soon'}</p>
      </div>
      <div className="project-grid">
        {slots.map((project, index) => project ? <ProjectCard key={project.id} project={project} index={index} /> : <Placeholder key={`placeholder-${index}`} index={index} />)}
      </div>
      {projects.length ? (
        <div className="work-note">
          <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      ) : (
        <div className="work-note">
          <p>A space for objects, ideas, and the process behind them.<br />New projects will be here soon.</p>
          <a className="text-link" href={about.path}>A little about me <span aria-hidden="true">↗</span></a>
        </div>
      )}
    </section>
  )
}

function About({ onOpen }) {
  const photos = [profile.portrait, ...aboutPhotos, ...aboutPhotography].filter(Boolean)
  return (
    <section className="about-page" aria-labelledby="about-title">
      <div className="about-intro">
        <div className="about-copy">
          <h1 id="about-title">{profile.greeting}</h1>
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="contact-block">
            <h2>Let’s connect.</h2>
            <div className="contact-links">
              {profile.socials.map((social) => (
                <a className="text-link" key={social.url} href={social.url} target="_blank" rel="noopener noreferrer">
                  {social.label} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
              <a className="email-link text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="software-logos" role="group" aria-label="Software I use">
              {profile.software.map(({ src, alt }) => (
                <img key={src} src={src} alt={alt} title={alt} width="42" height="42" />
              ))}
            </div>
          </div>
        </div>
        {profile.portrait && <Photo photo={profile.portrait} className="about-portrait" eager onOpen={() => onOpen(photos, 0)} />}
      </div>
      {aboutPhotos.length > 0 && (
        <div className="about-photo-grid" role="group" aria-label="Selected drawings, models, and studio work">
          {aboutPhotos.map((photo, index) => <Photo key={photo.src} photo={photo} onOpen={() => onOpen(photos, index + (profile.portrait ? 1 : 0))} />)}
        </div>
      )}
      {aboutPhotography.length > 0 && (
        <div className="about-photography-grid" role="group" aria-label="Selected photography">
          {aboutPhotography.map((photo, index) => <Photo key={photo.src} photo={photo} onOpen={() => onOpen(photos, index + aboutPhotos.length + (profile.portrait ? 1 : 0))} />)}
        </div>
      )}
    </section>
  )
}

function CaseStudySection({ section, projectId, onOpenPhoto }) {
  const headingId = `${projectId}-${section.id}`
  const renderPhotos = (images) => images?.map((photo, index) => (
    <Photo key={`${photo.src}-${index}`} photo={photo} className="editorial-photo" onOpen={() => onOpenPhoto(photo)} />
  ))
  return (
    <section
      className={`case-study-section case-study-section--${section.layout || 'wide'}`}
      data-section-id={headingId}
      aria-labelledby={section.title ? headingId : undefined}
      aria-label={section.title ? undefined : section.model?.title}
    >
      <div className="case-section-copy">
        {section.title && <h2 id={headingId}>{section.title}</h2>}
        {section.body && <p className="case-section-body">{section.body}</p>}
        {section.bullets?.length > 0 && <ul className="case-section-bullets">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
        {section.steps && (
          <>
            <h3 className="case-section-body">{section.steps.title}</h3>
            <ol className="case-section-bullets">{section.steps.items.map((item) => <li key={item}>{item}</li>)}</ol>
          </>
        )}
        {section.link && <a className="text-link case-study-link" href={section.link.url} target="_blank" rel="noopener noreferrer">{section.link.label}</a>}
        {section.cutList?.length > 0 && (
          <table className="case-cut-list">
            <caption>Lumber cut list</caption>
            <thead>
              <tr><th scope="col">Size (in.)</th><th scope="col">Pieces</th></tr>
            </thead>
            <tbody>
              {section.cutList.map(([size, pieces]) => (
                <tr key={size}><th scope="row">{size}</th><td>{pieces}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {(section.images?.length > 0 || section.model || section.video) && (
        <div className="case-section-media">
          {section.model && <RhinoModel model={section.model} showTitle={section.model.title !== section.title} />}
          {renderPhotos(section.images)}
          {section.video && (
            <video
              className="case-section-video"
              src={section.video.src}
              poster={section.video.poster}
              aria-label={section.video.label}
              width={section.video.width}
              height={section.video.height}
              controls
              playsInline
              preload="metadata"
            >
              <a href={section.video.src}>Watch {section.video.label}</a>
            </video>
          )}
        </div>
      )}
      {section.subsections?.length > 0 && (
        <div className="case-subsections">
          {section.subsections.map((subsection) => (
            <div
              key={subsection.id}
              id={`${headingId}-${subsection.id}`}
              className={`case-subsection${subsection.align === 'right' ? ' case-subsection--right' : ''}`}
            >
              <div className="case-subsection-copy">
                {subsection.title && <h3>{subsection.title}</h3>}
                {subsection.body && <p className="case-section-body">{subsection.body}</p>}
              </div>
              {subsection.images?.length > 0 && <div className="case-subsection-media">{renderPhotos(subsection.images)}</div>}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function Project({ project, onOpen }) {
  const editorial = Boolean(project.sections?.length)
  const hero = project.hero || (project.cover ? { src: project.cover, alt: project.coverAlt || project.title } : null)
  const sectionPhotos = project.sections?.flatMap((section) => [
    ...(section.images || []),
    ...(section.subsections?.flatMap((subsection) => subsection.images || []) || []),
  ])
  const gallery = editorial ? [hero, ...sectionPhotos].filter(Boolean) : project.images?.length ? project.images : hero ? [hero] : []
  const openPhoto = (photo) => onOpen(gallery, gallery.indexOf(photo))
  const nextProject = publishedProjects.length > 1 ? publishedProjects[(publishedProjects.indexOf(project) + 1) % publishedProjects.length] : null
  const metadata = project.metadata || [['Discipline', project.category], ['Year', project.year], ['Type', project.role], ['Tools', project.tools]].filter(([, value]) => value)
  const projectNumber = project.slot ? `Project ${String(project.slot).padStart(2, '0')}` : null
  const projectLabel = [projectNumber, project.category].filter(Boolean).join(' / ')
  return (
    <article className={`case-study${editorial ? ' case-study--editorial' : ''}`} aria-labelledby="project-title">
      <header className="project-header">
        <div>
          {projectLabel && <p className="eyebrow">{projectLabel}</p>}
          <h1 id="project-title">{project.title}</h1>
          {project.summary && <p className="project-summary">{project.summary}</p>}
          {project.link && <a className="text-link case-study-link" href={project.link.url} target="_blank" rel="noopener noreferrer">{project.link.label}</a>}
        </div>
        {metadata.length > 0 && (
          <dl className="project-metadata">
            {metadata.map(([label, value, startDate]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{startDate ? `${value} (${startDate})` : value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>
      {editorial ? (
        <>
          {hero && <Photo photo={hero} className="case-study-hero editorial-photo" eager onOpen={() => openPhoto(hero)} />}
          {project.overview && (
            <section className={`case-study-overview${project.overview.layout === 'centered' ? ' case-study-overview--centered' : ''}`} aria-labelledby="overview-title">
              <h2 id="overview-title">{project.overview.title}</h2>
              <div className="case-overview-body">{project.overview.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              {project.overview.features && <dl className="case-features">{project.overview.features.map((feature) => <div key={feature.title}><dt>{feature.title}</dt><dd>{feature.body}</dd></div>)}</dl>}
            </section>
          )}
          {project.sections.map((section) => <CaseStudySection key={section.id} section={section} projectId={project.id} onOpenPhoto={openPhoto} />)}
        </>
      ) : <div className="project-gallery">{gallery.map((photo, index) => <Photo key={`${photo.src}-${index}`} photo={photo} onOpen={() => onOpen(gallery, index)} />)}</div>}
      {nextProject && (
        <nav className="project-pagination" aria-label="Project navigation">
          <a className="text-link" href={projectPath(nextProject)}>Next: {nextProject.title} →</a>
        </nav>
      )}
    </article>
  )
}

function Lightbox({ selection, onClose, onStep }) {
  const dialogRef = useRef(null)
  const open = Boolean(selection)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [open])

  const photo = selection?.images[selection.index]
  const multiple = (selection?.images.length || 0) > 1
  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Image preview"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={(event) => {
        if (!multiple) return
        if (event.key === 'ArrowRight') { event.preventDefault(); onStep(1) }
        if (event.key === 'ArrowLeft') { event.preventDefault(); onStep(-1) }
      }}
    >
      <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close image preview">Close <span aria-hidden="true">×</span></button>
      {multiple && <button className="lightbox-arrow lightbox-previous" type="button" aria-label="Previous image" onClick={() => onStep(-1)}>←</button>}
      {multiple && <span className="lightbox-count" aria-live="polite">{selection.index + 1} / {selection.images.length}</span>}
      {photo && <figure className="lightbox-figure"><img className="lightbox-image" src={photo.src} alt={photo.alt} /></figure>}
      {multiple && <button className="lightbox-arrow lightbox-next" type="button" aria-label="Next image" onClick={() => onStep(1)}>→</button>}
    </dialog>
  )
}

function RouteContent({ page }) {
  const [selection, setSelection] = useState(null)
  function onOpen(images, index) { setSelection({ images, index }) }
  function onStep(direction) {
    setSelection((current) => current ? { ...current, index: (current.index + direction + current.images.length) % current.images.length } : null)
  }
  let content
  if (page === home) content = <Work />
  else if (page === about) content = <About onOpen={onOpen} />
  else if (page?.project) content = <Project project={page.project} onOpen={onOpen} />
  else content = <section className="not-found"><p className="eyebrow">404</p><h1>This page isn’t here.</h1><p>Let’s get you back to the work.</p><a className="text-link" href={home.path}>View all work ↗</a></section>
  return <>{content}<Lightbox selection={selection} onClose={() => setSelection(null)} onStep={onStep} /></>
}

function App({ page }) {
  const active = page === about ? 'about' : page ? 'work' : null

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation active={active} />
      <main id="main" className="site-main" data-project-id={page?.project?.id} tabIndex={-1}><RouteContent page={page} /></main>
      <Footer />
    </>
  )
}

export default App
