import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vibetech.in'

    // Core Pages
    const routes = [
        '',
        '/about',
        '/services',
        '/portfolio',
        '/contact',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }))

    // Add dynamic services
    const services = [
        '/services/web',
        '/services/app',
        '/services/ecommerce',
        '/services/ui-ux',
        '/services/amc',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }))

    return [...routes, ...services]
}
