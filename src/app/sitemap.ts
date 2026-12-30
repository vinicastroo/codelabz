import type { MetadataRoute } from 'next'
import { absoluteUrl, buildAlternates } from '@/lib/seo'
import { routing } from '@/i18n/routing'
import { projects } from '@/data/projects'
import { posts } from '@/data/posts'

/**
 * Só os posts têm data real de alteração. As outras páginas ficam sem
 * `lastModified`: uma data que muda a cada build faz o Google ignorar o campo.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/servicos',
    '/projetos',
    '/contato',
    '/blog',
    ...projects.map((project) => `/projetos/${project.slug}`),
  ]

  const pages = routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: absoluteUrl(locale, path),
      alternates: { languages: buildAlternates(locale, path).languages },
    })),
  )

  // Os posts só existem em português.
  const articles = posts.map((post) => ({
    url: absoluteUrl('pt', `/blog/${post.slug}`),
    lastModified: new Date(post.date),
  }))

  return [...pages, ...articles]
}
