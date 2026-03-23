'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Zap, Phone } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
    { name: 'Website Development', href: '/services/web', icon: '🌐' },
    { name: 'E-Commerce Website', href: '/services/ecommerce', icon: '🛒' },
    { name: 'Mobile Apps', href: '/services/app', icon: '📱' },
    { name: 'UI/UX Design', href: '/services/ui-ux', icon: '🎨' },
    { name: 'Digital Marketing', href: '/services/marketing', icon: '📈' },
    { name: 'Maintenance (AMC)', href: '/services/amc', icon: '🛠️' },
    { name: 'Custom Software', href: '/services/software', icon: '💻' },
    { name: 'AI & ML Solutions', href: '/services/ai-ml', icon: '🧠' },
]

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services', hasDropdown: true },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Estimate', href: '/estimate' },
    { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [servicesOpen, setServicesOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Close mobile menu on route change
    useEffect(() => { setMobileOpen(false) }, [pathname])

    const isActive = (href: string) =>
        href === '/' ? pathname === '/' : pathname?.startsWith(href)

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-navy/80 backdrop-blur-xl border-b border-white/5 shadow-sm py-0'
                    : 'bg-transparent py-2'
                    }`}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                <Zap className="w-5 h-5 text-white fill-white/20" />
                            </div>
                            <span className="font-display font-extrabold text-2xl tracking-tight text-white" style={{ color: 'var(--text-1)' }}>
                                Vibe<span className="gradient-text shimmer-text">Tech</span>
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <div key={link.name} className="relative group">
                                    {link.hasDropdown ? (
                                        <button
                                            onMouseEnter={() => setServicesOpen(true)}
                                            onMouseLeave={() => setServicesOpen(false)}
                                            className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-200 ${isActive(link.href)
                                                ? 'text-primary font-bold'
                                                : 'text-white/60 hover:text-primary'
                                                }`}
                                            style={{ color: isActive(link.href) ? 'var(--primary)' : 'var(--text-2)' }}
                                        >
                                            {link.name}
                                            <ChevronDown className="w-3.5 h-3.5" />
                                            {/* Active underline */}
                                            {isActive(link.href) && (
                                                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full" />
                                            )}
                                        </button>
                                    ) : (
                                        <Link
                                            href={link.href}
                                            className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${isActive(link.href)
                                                ? 'text-primary font-bold'
                                                : 'text-white/60 hover:text-primary'
                                                }`}
                                            style={{ color: isActive(link.href) ? 'var(--primary)' : 'var(--text-2)' }}
                                        >
                                            {link.name}
                                            {isActive(link.href) && (
                                                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full" />
                                            )}
                                        </Link>
                                    )}

                                    {/* Services Dropdown */}
                                    {link.hasDropdown && (
                                        <div
                                            onMouseEnter={() => setServicesOpen(true)}
                                            onMouseLeave={() => setServicesOpen(false)}
                                            className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-navy-card/95 backdrop-blur-xl border border-white/5 shadow-xl rounded-2xl overflow-hidden transition-all duration-300 ${servicesOpen
                                                ? 'opacity-100 translate-y-0 pointer-events-auto'
                                                : 'opacity-0 -translate-y-2 pointer-events-none'
                                                }`}
                                        >
                                            <div className="p-2">
                                                {services.map((s) => (
                                                    <Link
                                                        key={s.href}
                                                        href={s.href}
                                                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors duration-150 group/item"
                                                    >
                                                        <span className="text-lg">{s.icon}</span>
                                                        <span className={`text-sm font-medium transition-colors ${pathname === s.href ? 'text-primary' : 'text-slate-700 group-hover/item:text-primary'
                                                            }`}
                                                            style={{ color: pathname === s.href ? 'var(--primary)' : 'var(--text-2)' }}
                                                        >
                                                            {s.name}
                                                        </span>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* CTA row */}
                        <div className="hidden md:flex items-center gap-4">
                            {/* Quick phone */}
                            <a
                                href="tel:+918530730065"
                                className="flex items-center gap-1.5 text-slate-500 hover:text-primary text-sm transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5 text-primary" />
                                +91 85307 30065
                            </a>
                            <Magnetic>
                                <Link href="/contact" className="btn-primary text-sm py-2.5 px-5">
                                    Get Started
                                </Link>
                            </Magnetic>
                        </div>

                        {/* Mobile Toggle */}
                        <button
                            className="md:hidden p-2 rounded-xl bg-white/5 text-white"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] md:hidden bg-navy/98 backdrop-blur-2xl flex flex-col justify-center p-8"
                    >
                        <button
                            className="absolute top-6 right-6 p-3 rounded-full bg-white/5 border border-white/10 text-white"
                            onClick={() => setMobileOpen(false)}
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex flex-col gap-6">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`text-4xl font-display font-extrabold transition-all ${isActive(link.href)
                                            ? 'gradient-text'
                                            : 'text-slate-400 hover:text-primary'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="mt-16 pt-10 border-t border-white/10"
                        >
                            <p className="text-slate-400 text-xs uppercase tracking-widest mb-6">Connect With Us</p>
                            <div className="flex flex-col gap-4">
                                <a href="tel:+918530730065" className="flex items-center gap-3 text-white/80 hover:text-primary transition-colors text-lg">
                                    <Phone className="w-5 h-5 text-primary" /> +91 85307 30065
                                </a>
                                <Link
                                    href="/contact"
                                    onClick={() => setMobileOpen(false)}
                                    className="btn-primary justify-center py-4 text-center mt-4"
                                >
                                    Start Your Project
                                </Link>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
