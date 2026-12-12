/** Route builders, so URLs are defined in one place (trailing slashes match the static export). */
export const routes = {
  home: '/',
  section: (id: string) => `/#${id}`,
  project: (slug: string) => `/work/${slug}/`,
  resume: '/resume/',
} as const
