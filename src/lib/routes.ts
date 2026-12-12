export const routes = {
  home: '/',
  section: (id: string) => (id === 'top' ? '/' : `/#${id}`),
  project: (slug: string) => `/work/${slug}/`,
  resume: '/resume/',
} as const
