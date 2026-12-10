import type { MetadataRoute } from 'next'
import { ARTICLES } from '@/content/articles'
import { SERVICES } from '@/content/services'
import { absoluteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes = [
    '',
    '/bang-gia',
    '/lien-he',
    '/ve-chung-toi',
    '/cam-ket',
    '/ho-kinh-doanh',
    '/lich-thue',
    '/tin-tuc',
    '/chinh-sach-bao-mat',
    '/dieu-khoan-su-dung',
  ].map((path) => ({
    url: absoluteUrl(path || '/'),
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const serviceRoutes = SERVICES.map((s) => ({
    url: absoluteUrl(`/dich-vu/${s.slug}`),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const articleRoutes = ARTICLES.map((a) => ({
    url: absoluteUrl(`/tin-tuc/${a.slug}`),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes]
}
