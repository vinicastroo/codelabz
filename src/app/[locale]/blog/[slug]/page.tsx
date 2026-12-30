import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, Tag, User } from 'lucide-react'
import { JsonLd } from '@/components/JsonLd'
import { articleJsonLd, breadcrumbJsonLd, absoluteUrl, buildOpenGraph, faqJsonLd, ogImage } from '@/lib/seo'
import type { Locale } from '@/i18n/routing'
import { getPostBySlug, posts } from '@/data/posts'

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

function formatDate(dateISO: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${dateISO}T00:00:00`))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string }
  const post = getPostBySlug(slug)

  if (!post) {
    return {}
  }

  const seoTitle = post.metaTitle ?? post.title

  return {
    title: `${seoTitle} | Codelabz`,
    description: post.excerpt,
    // Os posts só existem em português: /en/blog/* aponta para a versão original.
    alternates: { canonical: absoluteUrl('pt', `/blog/${post.slug}`) },
    openGraph: buildOpenGraph({
      locale: 'pt',
      path: `/blog/${post.slug}`,
      title: seoTitle,
      description: post.excerpt,
      images: [ogImage(post.image)],
      type: 'article',
    }),
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: post.excerpt,
    },
  }
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string }
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const bc = await getTranslations({ locale, namespace: 'menu' })

  const postUrl = absoluteUrl('pt', `/blog/${post.slug}`)
  const shareLinks = [
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`, hover: 'hover:bg-[#1877F2]' },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`, hover: 'hover:bg-[#0A66C2]' },
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${postUrl}`)}`, hover: 'hover:bg-[#25D366]' },
  ]

  const moreArticles = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  return (
    <div className="bg-white min-h-screen pb-20">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: locale === 'pt' ? 'Início' : 'Home', path: '/' },
            { name: bc('blog'), path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          articleJsonLd({
            locale: 'pt',
            slug: post.slug,
            title: post.title,
            description: post.excerpt,
            image: post.image,
            datePublished: post.date,
            authorName: post.author,
          }),
          ...(post.faq ? [faqJsonLd(post.faq)] : []),
        ]}
      />
      <div className="w-full h-[40vh] md:h-[50vh] relative overflow-hidden mb-12 bg-codelabz-dark">
        <Image
          src={post.image}
          alt={locale === 'pt' ? `Capa do artigo "${post.title}"` : `Cover image for "${post.title}"`}
          fill
          sizes="100vw"
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-codelabz-dark via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="container mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 font-medium text-sm backdrop-blur-md bg-white/10 px-4 py-2 rounded-full w-fit">
              <ArrowLeft size={16} /> {locale === 'pt' ? 'Voltar para o blog' : 'Back to blog'}
            </Link>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 max-w-4xl leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-codelabz-accent rounded-full flex items-center justify-center text-white">
                  <User size={16} />
                </div>
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-codelabz-accent" />
                <span>{formatDate(post.date, locale)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-codelabz-accent" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-codelabz-accent" />
                <span>{post.category}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <article lang="pt-BR" className="container mx-auto px-6 max-w-3xl">
        <div className="prose prose-lg max-w-none mb-16 prose-headings:font-display">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
          {post.faq && (
            <section>
              <h2>Perguntas frequentes</h2>
              {post.faq.map(({ question, answer }) => (
                <div key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </section>
          )}
        </div>

        <div className="border-t border-slate-100 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-slate-500 font-medium">
            {locale === 'pt' ? 'Gostou deste artigo? Compartilhe:' : 'Liked this article? Share it:'}
          </div>
          <div className="flex gap-4">
            {shareLinks.map(({ label, href, hover }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 ${hover} hover:text-white text-slate-600 transition-all font-medium text-sm`}
              >
                <Share2 size={16} /> {label}
              </a>
            ))}
          </div>
        </div>
      </article>

      {moreArticles.length > 0 && (
        <section className="container mx-auto px-6 mt-20 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-codelabz-dark mb-8">
            {locale === 'pt' ? 'Continue lendo' : 'Keep reading'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {moreArticles.map((related) => (
              <Link href={`/blog/${related.slug}`} key={related.slug} className="group h-full">
                <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 h-full flex flex-col">
                  <div className="relative h-44 overflow-hidden bg-slate-200">
                    <Image
                      src={related.image}
                      alt={`Imagem de capa do artigo "${related.title}"`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 backdrop-blur-sm text-codelabz-accent text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                        <Tag size={12} /> {related.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-base font-display font-bold text-codelabz-dark mb-2 leading-tight group-hover:text-codelabz-accent transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">{related.excerpt}</p>
                    <div className="mt-auto pt-3 border-t border-slate-50 flex items-center text-codelabz-accent font-bold text-xs gap-2 group/btn">
                      {locale === 'pt' ? 'Ler artigo' : 'Read article'}
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
