'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Code2, Smartphone, Globe, Layers, PenTool, Bot, ArrowRight, CheckCircle2, Zap, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import ServiceOrb from '@/components/ui/ServiceOrb'

const services = [
    {
        id: 'web',
        title: 'Website Development',
        desc: 'High-converting, responsive websites engineered with modern frameworks and SEO best practices.',
        icon: Globe,
        orbType: 'web' as const,
        features: ['1–3 Pages (Basic)', 'Next.js / React', 'WhatsApp Integration', 'Speed Optimization'],
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2672&auto=format&fit=crop',
    },
    {
        id: 'ecommerce',
        title: 'E-Commerce Solutions',
        desc: 'Custom online stores designed to scale your sales with secure payment and inventory management.',
        icon: ShoppingCart,
        orbType: 'app' as const,
        features: ['Payment Gateway', 'Order Management', 'Coupon System', 'Unlimited Products'],
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2632&auto=format&fit=crop',
    },
    {
        id: 'app',
        title: 'Mobile App Development',
        desc: 'Native and cross-platform mobile applications tailored for iOS and Android ecosystems.',
        icon: Smartphone,
        orbType: 'marketing' as const,
        features: ['Android & iOS Apps', 'Push Notifications', 'API Integration', 'Custom UI/UX'],
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2574&auto=format&fit=crop',
    },
    {
        id: 'ui-ux',
        title: 'UI/UX Design',
        desc: 'Data-driven and aesthetically premium interfaces that maximize user retention and engagement.',
        icon: PenTool,
        orbType: 'web' as const,
        features: ['Wireframing', 'Prototyping', 'Design Systems', 'User Research'],
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
    },
    {
        id: 'marketing',
        title: 'Digital Marketing',
        desc: 'Boost your brand awareness and sales with data-driven social media and search campaigns.',
        icon: Bot,
        orbType: 'ai' as const,
        features: ['Social Media Growth', 'SEO Strategy', 'Content Marketing', 'Ad Campaigns'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
    },
    {
        id: 'amc',
        title: 'Maintenance (AMC)',
        desc: 'Reliable security updates, performance monitoring, and priority support for your peace of mind.',
        icon: Layers,
        orbType: 'cloud' as const,
        features: ['Security Updates', 'Monthly Backups', 'Performance Monitoring', 'Priority Support'],
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2670&auto=format&fit=crop',
    },
]

function ServicesShowcase() {
    const [active, setActive] = useState(0)

    useEffect(() => {
        const t = setInterval(() => setActive(a => (a + 1) % services.length), 6000)
        return () => clearInterval(t)
    }, [])

    const featured = services[active]

    return (
        <div className="flex flex-col lg:flex-row gap-8 py-10">
            {/* Featured Spotlight Card */}
            <div className="w-full lg:w-5/12 bg-navy-mid border border-white/5 rounded-[2rem] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-colors duration-700" />

                <div className="relative z-10 flex-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="h-full flex flex-col justify-center"
                        >
                            {/* Agency Interactive Image Embed */}
                            <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-10 border border-white/10 group">
                                <Image
                                    src={featured.image}
                                    alt={featured.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/20 transition-colors duration-500" />
                            </div>

                            <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 overflow-hidden">
                                <ServiceOrb type={featured.orbType} active={true} />
                            </div>

                            <h3 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
                                {featured.title}
                            </h3>
                            <p className="text-white/80 text-base md:text-lg mb-10 leading-relaxed max-w-md font-light">
                                {featured.desc}
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                {featured.features.map((feature: string) => (
                                    <li key={feature} className="flex items-center gap-2 text-white/80 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto">
                                <Link href={`/services/${featured.id}`} className="inline-flex items-center gap-2 text-white font-semibold group/link">
                                    <span className="border-b border-primary pb-0.5 group-hover/link:text-primary transition-colors">Explore Service</span>
                                    <ArrowRight className="w-4 h-4 text-primary group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Grid of Other Services */}
            <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                {services.map((s, i) => (
                    <button
                        key={s.title}
                        onClick={() => setActive(i)}
                        className={`relative text-left rounded-2xl p-6 transition-all duration-300 border overflow-hidden group ${active === i
                            ? 'border-primary/40 shadow-[0_0_30px_rgba(232,113,44,0.15)] bg-navy-mid'
                            : 'bg-white/5 border-white/5 hover:border-white/20'
                            }`}
                    >
                        <div className={`absolute inset-0 z-0 transition-opacity duration-700 ${active === i ? 'opacity-40' : 'opacity-10 group-hover:opacity-30'}`}>
                            <Image
                                src={s.image}
                                alt={s.title}
                                fill
                                className="object-cover mix-blend-overlay"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
                        </div>

                        <div className="relative z-10 flex items-start gap-4">
                            <div className={`mt-1 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors overflow-hidden ${active === i ? 'bg-primary/20 bg-opacity-10' : 'bg-white/5'}`}>
                                <ServiceOrb type={s.orbType} active={active === i} />
                            </div>
                            <div>
                                <h4 className={`font-display font-bold text-lg mb-2 transition-colors ${active === i ? 'text-white' : 'text-white/80'}`}>
                                    {s.title}
                                </h4>
                                <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                                    {s.desc}
                                </p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default function ServicesSection() {
    return (
        <section className="py-24 relative bg-navy overflow-hidden">
            <div className="container-custom relative z-10">
                <div className="max-w-3xl mb-16 reveal">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-6">
                        <Zap className="w-3.5 h-3.5 text-primary" />
                        Our Expertise
                    </div>

                    <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6 tracking-tight">
                        Comprehensive Digital <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Capabilities</span>
                    </h2>

                    <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl font-light">
                        From enterprise platforms to intelligent AI integrations, we deliver end-to-end technology solutions designed for scale and market dominance.
                    </p>
                </div>

                <div className="reveal-up delay-200">
                    <ServicesShowcase />
                </div>
            </div>
        </section>
    )
}
