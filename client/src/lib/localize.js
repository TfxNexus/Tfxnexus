import { linksVi, projectsVi, studiesVi } from '../data/content.vi'

// Both return the item in the chosen language. Anything without a translation stays English.
export const localizeProject = (project, lang) => (lang === 'vi' ? { ...project, ...projectsVi[project.id] } : project)

export function localizeStudy(study, lang) {
  const vi = lang === 'vi' && studiesVi[study.id]
  if (!vi) return study
  return {
    ...study,
    ...vi,
    screenshots: study.screenshots?.map((shot, i) => {
      const [alt, caption] = vi.screenshots?.[i] ?? [shot.alt, shot.caption]
      return { ...shot, alt, caption }
    }),
    links: study.links?.map(link => ({ ...link, label: linksVi[link.label] ?? link.label })),
  }
}
