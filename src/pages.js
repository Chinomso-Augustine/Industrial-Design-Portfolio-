import { profile, projects } from './content'

export const home = {
  path: import.meta.env.BASE_URL,
  title: `${profile.name} | Industrial Design Portfolio`,
  description: `${profile.name} designs furniture, lighting, interiors and websites using Rhino, Figma and React. Explore industrial design, UI/UX and front-end projects.`,
}

export const about = {
  path: `${home.path}about/`,
  title: `About ${profile.name} | Industrial Designer`,
  description: `Meet ${profile.name}, a designer working across physical products and digital experiences. View studio work, photography and contact information.`,
}

export const publishedProjects = projects.filter((project) => !project.upcoming)

export function projectPath(project) {
  return `${home.path}project/${encodeURIComponent(project.id)}/`
}

export const pages = [
  home,
  about,
  ...publishedProjects.map((project) => ({
    path: projectPath(project),
    title: `${project.title} | ${project.category} by ${profile.name}`,
    description: project.description || project.summary || project.overview?.paragraphs?.[0],
    project,
  })),
]

export function findPage(pathname) {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
  return pages.find((page) => page.path === path)
}
