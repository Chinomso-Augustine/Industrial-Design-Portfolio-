import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { profile } from './content'
import { about, home, pages, publishedProjects } from './pages'

function pageMetadata(page, site) {
  const absolute = (path) => new URL(path, site).href
  const { project, title, description } = page
  const url = absolute(page.path)
  const cover = page === home ? publishedProjects[0] : project
  const image = absolute(cover?.cover || profile.portrait.src)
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
    image,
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
      <meta name="author" content={profile.name} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={project ? 'article' : page === about ? 'profile' : 'website'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={cover?.coverAlt || profile.portrait.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }} />
    </>,
  )
}

export function renderPages(site) {
  return pages.map((page) => {
    if (!page.description) throw new Error(`Missing a page description for ${page.path}`)
    return {
      file: page.path.slice(home.path.length) + 'index.html',
      url: new URL(page.path, site).href,
      head: pageMetadata(page, site),
      body: renderToString(<App page={page} />),
    }
  })
}
