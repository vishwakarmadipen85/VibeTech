import type { Metadata } from 'next'
import './globals.css'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'
import CustomCursor from '@/components/ui/CustomCursor'
import NoiseOverlay from '@/components/ui/NoiseOverlay'
import Preloader from '@/components/ui/Preloader'

export const metadata: Metadata = {
    title: {
        default: 'VibeTech — Premium Digital Agency',
        template: '%s | VibeTech',
    },
    description: 'VibeTech is a premium digital agency in India specializing in Web Development, Mobile Apps, UI/UX Design, AI & ML, and IoT solutions. We transform ideas into exceptional digital products.',
    keywords: ['digital agency', 'web development', 'mobile apps', 'UI/UX design', 'AI solutions', 'machine learning', 'IoT', 'software development', 'India', 'Surat'],
    authors: [{ name: 'VibeTech' }],
    creator: 'VibeTech',
    metadataBase: new URL('https://vibetech.in'),
    openGraph: {
        title: 'VibeTech — Premium Digital Agency',
        description: 'Drive innovation in your business with VibeTech premium digital solutions — Web, Mobile, AI & IoT.',
        url: 'https://vibetech.in',
        siteName: 'VibeTech',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'VibeTech — Premium Digital Agency',
        description: 'Drive innovation in your business with VibeTech premium digital solutions.',
        creator: '@vibetech',
    },
    robots: {
        index: true,
        follow: true,
    },
}

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
            </head>
            <body className="antialiased bg-navy selection:bg-primary/30 relative min-h-screen noise">
                <Preloader />
                <SmoothScrollProvider>
                    <NoiseOverlay />
                    <Navbar />
                    <FloatingButtons />
                    <main>{children}</main>
                    <Footer />
                </SmoothScrollProvider>
                <SpeedInsights />
            </body>
        </html>
    )
}
