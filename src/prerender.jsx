import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { profile } from './content'
import { about, home, pages, publishedProjects } from './pages'
import { sectionPhotos } from './lib/project-assets'

function pageMetadata(page, site, preview) {
  const absolute = (path) => new URL(path, site).href
  const { project, title, description } = page
  const url = absolute(page.path)
  const person = {
    '@type': 'Person',
    '@id': absolute(about.path) + '#person',
    name: profile.name,
    url: absolute(about.path),
    email: profile.email,
    image: absolute(profile.portrait.src),
    sameAs: profile.socials.map(({ url }) => url),
    knowsAbout: [...new Set(publishedProjects.map(({ category }) => category))],
  }
  const data = {
    '@context': 'https://schema.org',
    '@type': project ? 'CreativeWork' : page === about ? 'ProfilePage' : 'CollectionPage',
    name: project?.title || title,
    url,
    description,
    image: absolute(preview.src),
  }
  if (page === about) {
    data.mainEntity = person
  } else if (project) {
    data.creator = person
    data.genre = project.category
  } else {
    data.author = person
    data.hasPart = pages.filter((item) => item.project).map((item) => ({
      '@type': 'CreativeWork',
      name: item.project.title,
      genre: item.project.category,
      url: absolute(item.path),
      description: item.description,
    }))
  }

  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="author" content={profile.name} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={project ? 'article' : page === about ? 'profile' : 'website'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absolute(preview.fileName)} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content={preview.width} />
      <meta property="og:image:height" content={preview.height} />
      <meta property="og:image:alt" content={preview.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }} />
    </>,
  )
}

export function renderPages(site) {
  return pages.map((page) => {
    if (!page.description) throw new Error(`Missing a page description for ${page.path}`)
    const cover = page === home ? publishedProjects[0] : page.project
    const preview = {
      fileName: `previews/${cover?.cover ? cover.id : 'portrait'}.jpg`,
      src: cover?.cover || profile.portrait.src,
      alt: cover?.coverAlt || profile.portrait.alt,
      width: 1200,
      height: 630,
    }
    return {
      file: page.path.slice(home.path.length) + 'index.html',
      url: new URL(page.path, site).href,
      preview,
      thumbnails: sectionPhotos(page.project?.sections).filter((photo) => photo.thumbnail),
      head: pageMetadata(page, site, preview),
      body: renderToString(<App page={page} />),
    }
  })
}
