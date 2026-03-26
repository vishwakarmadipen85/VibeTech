'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Code2, Smartphone, Globe, Layers, PenTool, Bot, ArrowRight, CheckCircle2, Zap, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import ServiceOrb from '@/components/ui/ServiceOrb'

const services = [
    {
        id: 'web-app',
        title: 'Web & App Development',
        desc: 'High-performing digital products',
        icon: Globe,
        orbType: 'web' as const,
        features: ['Next.js / React Native', 'Custom Architecture', 'API Integrations', 'Speed Optimization'],
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2672&auto=format&fit=crop',
    },
    {
        id: 'ui-ux',
        title: 'UI/UX Design',
        desc: 'Clean and modern user experiences',
        icon: PenTool,
        orbType: 'app' as const,
        features: ['Wireframing', 'Prototyping', 'Design Systems', 'User Research'],
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
    },
    {
        id: 'ai-automation',
        title: 'AI Automation',
        desc: 'Smart automation for growth',
        icon: Bot,
        orbType: 'ai' as const,
        features: ['Custom Chatbots', 'Workflow Automation', 'Data Analytics', 'Machine Learning'],
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2600&auto=format&fit=crop',
    },
    {
        id: 'marketing',
        title: 'Digital Marketing (SEO)',
        desc: 'SEO and growth strategies',
        icon: Zap,
        orbType: 'marketing' as const,
        features: ['SEO Strategy', 'Content Marketing', 'Social Media Growth', 'Ad Campaigns'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
    }
]

function ServicesShowcase() {
    const [active, setActive] = useState(0)

    useEffect(() => {
        const t = setInterval(() => setActive(a => (a + 1) % services.length), 6000)
        return () => clearInterval(t)
    }, [])

    const featured = services[active]

    return (
        <div className="flex flex-col lg:flex-row gap-5 py-2">
            {/* Featured Spotlight Card */}
            <div className="w-full lg:w-5/12 bg-navy-mid border border-white/5 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-colors duration-700" />

                <div className="relative z-10 flex-1">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3 }}
                            className="h-full flex flex-col justify-center"
                        >
                            {/* Agency Interactive Image Embed */}
                            <div className="relative w-full h-48 md:h-56 rounded-2xl overflow-hidden mb-6 border border-white/10 group">
                                <Image
                                    src={featured.image}
                                    alt={featured.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/20 transition-colors duration-500" />
                            </div>

                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                                    <ServiceOrb type={featured.orbType} active={true} />
                                </div>
                                <h3 className="font-display font-bold text-2xl md:text-3xl text-white">
                                    {featured.title}
                                </h3>
                            </div>
                            
                            <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 font-light">
                                {featured.desc}
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                                {featured.features.map((feature: string) => (
                                    <li key={feature} className="flex items-center gap-2 text-white/80 text-xs">
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto">
                                <Link href={`/services/${featured.id}`} className="inline-flex items-center gap-2 text-white text-sm font-semibold group/link">
                                    <span className="border-b border-primary pb-0.5 group-hover/link:text-primary transition-colors">Explore Service</span>
                                    <ArrowRight className="w-3.5 h-3.5 text-primary group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Grid of Other Services */}
            <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((s, i) => (
                    <button
                        key={s.title}
                        onClick={() => setActive(i)}
                        className={`relative text-left rounded-2xl p-4 md:p-5 transition-all duration-300 border overflow-hidden group ${active === i
                            ? 'border-primary/40 shadow-[0_0_20px_rgba(232,113,44,0.15)] bg-navy-mid'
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
                            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent" />
                        </div>

                        <div className="relative z-10 flex flex-col justify-center h-full gap-3">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors overflow-hidden ${active === i ? 'bg-primary/20 bg-opacity-10' : 'bg-white/5'}`}>
                                    <ServiceOrb type={s.orbType} active={active === i} />
                                </div>
                                <h4 className={`font-display font-bold text-base transition-colors ${active === i ? 'text-white' : 'text-white/80'}`}>
                                    {s.title}
                                </h4>
                            </div>
                            <p className="text-white/60 text-xs leading-relaxed line-clamp-2 pr-2">
                                {s.desc}
                            </p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default function ServicesSection() {
    return (
        <section className="py-16 relative bg-navy overflow-hidden">
            <div className="container-custom relative z-10">
                <div className="max-w-3xl mb-8 reveal">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-4">
                        <Zap className="w-3.5 h-3.5 text-primary" />
                        Our Expertise
                    </div>

                    <h2 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight mb-4 tracking-tight">
                        Our Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Services</span>
                    </h2>

                    <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl font-light">
                        We build, design, and grow digital products that drive real business results.
                    </p>
                </div>

                <div className="reveal-up delay-100">
                    <ServicesShowcase />
                </div>
            </div>
        </section>
    )
}
