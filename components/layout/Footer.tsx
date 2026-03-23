'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Zap, Mail, Phone, MapPin, Twitter, Linkedin, Github, Instagram, ArrowRight, BookOpen, CheckCircle, XCircle, MessageCircle } from 'lucide-react'

const footerLinks = {
    Services: [
        { name: 'Website Development', href: '/services/web' },
        { name: 'Mobile Apps', href: '/services/app' },
        { name: 'E-Commerce Stores', href: '/services/ecommerce' },
        { name: 'UI/UX Design', href: '/services/ui-ux' },
        { name: 'Maintenance (AMC)', href: '/services/amc' },
    ],
    Company: [
        { name: 'About Us', href: '/about' },
        { name: 'Portfolio', href: '/portfolio' },
        { name: 'Contact', href: '/contact' },
    ],
}

const socials = [
    { icon: Phone, href: 'tel:+918530730065', label: 'Call Us' },
    { icon: MessageCircle, href: 'https://wa.me/918530730065', label: 'WhatsApp' },
    { icon: Twitter, href: 'https://twitter.com/vibetechnexus', label: 'Twitter' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/vibe-tech-2752373b2/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/vibetechnexus?igsh=Nng3aDY1NjNsb2pp', label: 'Instagram' },
    { icon: BookOpen, href: 'https://Medium.com/@shaiikhanass', label: 'Medium' },
]

export default function Footer() {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [message, setMessage] = useState('')

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!email) return

        setStatus('loading')
        setMessage('')

        try {
            // Import Firebase dynamically to keep bundle size small
            const { db } = await import('@/lib/firebase');
            const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');

            // Write directly to Firestore
            await addDoc(collection(db, 'subscribers'), {
                email,
                subscribedAt: serverTimestamp(),
                isActive: true
            });

            setStatus('success')
            setMessage('Thanks! You have successfully subscribed.')
            setEmail('')
        } catch (err: any) {
            console.error(err);
            setStatus('error')
            setMessage(err.message || 'An error occurred. Please try again.')
        }

        // Reset status message after a few seconds
        setTimeout(() => {
            if (status !== 'success') {
                setStatus('idle')
                setMessage('')
            }
        }, 5000)
    }

    return (
        <footer className="bg-navy-mid border-t border-white/5 relative overflow-hidden" style={{ backgroundColor: 'var(--navy-mid)' }}>
            {/* Background glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#73BCF3]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#C084FC]/3 rounded-full blur-3xl pointer-events-none" />

            <div className="container-custom py-16">
                {/* Top row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {/* Brand — spans 2 cols */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                                <Zap className="w-5 h-5 text-white fill-white/20" />
                            </div>
                            <span className="font-display font-extrabold text-2xl tracking-tight text-white" style={{ color: 'var(--text-1)' }}>
                                Vibe<span className="gradient-text shimmer-text">Tech</span>
                            </span>
                        </Link>
                        <p className="text-white/80 text-sm leading-relaxed mb-5 max-w-xs" style={{ color: 'var(--text-2)' }}>
                            We transform ideas into premium digital experiences — websites, apps, and AI solutions that drive real growth.
                        </p>
                        <div className="flex gap-3 mb-6">
                            {socials.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/70 hover:text-primary hover:bg-primary/10 transition-all duration-200"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                        {/* Mini contact */}
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-white/80 text-sm" style={{ color: 'var(--text-2)' }}>
                                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                                <a href="mailto:vibetechnexus@gmail.com" className="hover:text-primary transition-colors">vibetechnexus@gmail.com</a>
                            </li>
                            <li className="flex items-center gap-2 text-white/80 text-sm" style={{ color: 'var(--text-2)' }}>
                                <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                                <a href="tel:+918530730065" className="hover:text-primary transition-colors">+91 85307 30065</a>
                            </li>
                            <li className="flex items-start gap-2 text-white/80 text-sm" style={{ color: 'var(--text-2)' }}>
                                <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                                <span>India (Global Remote Delivery)</span>
                            </li>
                        </ul>
                    </div>

                    {/* Links columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-widest" style={{ color: 'var(--text-1)' }}>{title}</h4>
                            <ul className="space-y-3">
                                {links.map((l) => (
                                    <li key={l.name}>
                                        <Link
                                            href={l.href}
                                            className="text-white/70 hover:text-primary text-sm transition-colors duration-200 flex items-center gap-1 group"
                                            style={{ color: 'var(--text-3)' }}
                                        >
                                            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-primary" />
                                            {l.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Subscribe Form column */}
                    <div>
                        <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-widest">Subscribe</h4>
                        <p className="text-white/70 text-sm leading-relaxed mb-4">
                            Get the latest insights on digital growth and technology trends.
                        </p>
                        <form
                            action="https://app.us6.list-manage.com/subscribe/post?u=b86cc3ba4009dc05027482df5&amp;id=37fdb81728&amp;f_id=003431e1f0"
                            method="post"
                            id="mc-embedded-subscribe-form"
                            name="mc-embedded-subscribe-form"
                            className="flex flex-col gap-2"
                            target="_blank"
                            noValidate
                        >
                            <div className="relative">
                                <input
                                    type="email"
                                    name="EMAIL"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email address"
                                    id="mce-EMAIL"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                                    required
                                />
                            </div>

                            {/* Mailchimp anti-bot field */}
                            <div aria-hidden="true" style={{ position: 'absolute', left: '-5000px' }}>
                                <input type="text" name="b_b86cc3ba4009dc05027482df5_37fdb81728" tabIndex={-1} value="" readOnly />
                            </div>

                            <button
                                type="submit"
                                name="subscribe"
                                id="mc-embedded-subscribe"
                                disabled={!email}
                                className="w-full bg-primary hover:bg-orange-600 disabled:bg-primary/50 disabled:cursor-not-allowed text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                            >
                                Subscribe <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="gradient-line my-10 opacity-30" />
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
                    <span>© 2026 VibeTech. All rights reserved. Made with ❤️ in India.</span>
                    <div className="flex gap-4">
                        <Link href="/privacy" className="px-4 py-2 rounded-full border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-xs font-bold tracking-wide bg-white/5">Privacy Policy</Link>
                        <Link href="/terms" className="px-4 py-2 rounded-full border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-xs font-bold tracking-wide bg-white/5">Terms & Conditions</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
