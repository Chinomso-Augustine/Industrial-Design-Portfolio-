// Project filenames are literal names on disk. Append any query after encoding.
export function projectAssets(folder) {
  const base = `${import.meta.env.BASE_URL}images/projects/${encodeURIComponent(folder)}/`
  return (filename) => base + encodeURIComponent(filename)
}

export function sectionPhotos(sections = []) {
  return sections.flatMap((section) => [
    ...(section.images || []),
    ...(section.subsections?.flatMap((subsection) => subsection.images || []) || []),
  ])
}
