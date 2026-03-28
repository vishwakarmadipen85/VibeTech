'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Filter } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'
import { motion, AnimatePresence } from 'framer-motion'
import React from 'react'
import Image from 'next/image'

const projects = [
    {
        title: 'Auto Portfolio Maker',
        category: 'Web App',
        tags: ['React', 'Tailwind', 'AI'],
        color: '#8b5cf6',
        desc: 'Deployed a streamlined generator for building interactive web portfolios instantly, reducing technical overhead.',
        link: 'https://vibeportfoliomaker.netlify.app/',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Dessi Chaska',
        category: 'Web',
        tags: ['React', 'Firebase', 'Tailwind'],
        color: '#f97316',
        desc: 'A premium, desi-themed food ordering website with a smart payment overview and 3D visual integration.',
        link: 'https://dessichaska.web.app/',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Stepper Shoes',
        category: 'Web',
        tags: ['Next.js', 'E-commerce', 'Tailwind'],
        color: '#A30927',
        desc: 'A premium, sustainable footwear platform focused on conscious comfort and modern minimalist aesthetics.',
        link: 'https://jocular-centaur-ef899b.netlify.app/',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Layered Love',
        category: 'Web',
        tags: ['React', 'Firebase', 'Tailwind'],
        color: '#FF69B4',
        desc: 'Interactive web application with seamless user experience.',
        link: 'https://layerredlove.web.app/',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Resume Maker',
        category: 'Web',
        tags: ['React', 'Firebase', 'Tailwind'],
        color: '#4B9CD3',
        desc: 'Professional resume building tool for polished CVs.',
        link: 'https://autoresumemaker.netlify.app/',
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'AttendanceIO',
        category: 'AI',
        tags: ['React', 'Face Recognition', 'Analytics'],
        color: '#22d3ee',
        desc: 'AI-powered attendance tracking system with face recognition, RFID support, and real-time analytics.',
        link: 'https://attendence-syatem-app.web.app/',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2600&auto=format&fit=crop'
    }
]

const filters = ['All', 'Web', 'Web App', 'Mobile', 'AI', 'Design']

export default function PortfolioPage() {
    const [active, setActive] = useState('All')
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
    const [winSize, setWinSize] = useState({ w: 1200, h: 800 })

    useEffect(() => {
        setWinSize({ w: window.innerWidth, h: window.innerHeight })
        const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY })
        const handleResize = () => setWinSize({ w: window.innerWidth, h: window.innerHeight })
        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('resize', handleResize)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

    return (
        <div className="bg-navy min-h-screen">
            {/* Hero */}
            <section className="pt-32 pb-16 relative overflow-hidden">
                <motion.div
                    className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"
                    animate={{
                        x: (mousePos.x - winSize.w / 2) * 0.03,
                        y: (mousePos.y - winSize.h / 2) * 0.03,
                    }}
                />
                <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
                    <div className="badge-orange mb-5 animate-breathe inline-block">⟹ Our Portfolio</div>
                    <h1 className="font-display font-extrabold text-5xl md:text-7xl text-white leading-tight mb-6">
                        {"Work That Makes ".split("").map((char, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.03 }}
                                className="char-reveal"
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                        <br />
                        {"Us ".split("").map((char, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.03 }}
                                className="char-reveal"
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                        <span className="gradient-text">Proud</span>
                    </h1>
                    <p className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto reveal-up">
                        Over 150 successful deployments across diverse industries. Each project is a testament to our commitment to excellence.
                    </p>
                </div>
            </section>

            {/* Filter tabs */}
            <section className="pb-12 relative z-20">
                <div className="container-custom">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {filters.map((f, idx) => (
                            <Magnetic key={f}>
                                <button
                                    onClick={() => setActive(f)}
                                    className={`px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${active === f
                                        ? 'bg-primary text-white shadow-[0_0_20px_rgba(232,113,44,0.3)]'
                                        : 'bg-white/5 text-white/50 border border-white/10 hover:border-primary/40 hover:text-white'
                                        }`}
                                >
                                    {f}
                                </button>
                            </Magnetic>
                        ))}
                    </div>
                </div>
            </section>

            {/* Grid with Grid AnimatePresence */}
            <section className="pb-24">
                <div className="container-custom">
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence mode='popLayout'>
                            {filtered.map((p, i) => (
                                <motion.div
                                    key={p.title}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    className="group relative bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden card-hover"
                                >
                                    {/* Project Preview */}
                                    <div
                                        className="h-60 relative overflow-hidden flex items-center justify-center p-8 group-hover:h-52 transition-all duration-500 rounded-t-[2rem] bg-navy-mid"
                                    >
                                        <Image src={p.image} alt={p.title} fill className="object-cover opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" />
                                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy/80 to-transparent z-10 pointer-events-none" />

                                        {/* Floating Tag */}
                                        <div
                                            className="absolute top-6 right-6 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full z-20 backdrop-blur-md"
                                            style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}50` }}
                                        >
                                            {p.category}
                                        </div>
                                    </div>

                                    <div className="p-8 relative z-10 bg-navy/40 backdrop-blur-sm border-t border-white/5">
                                        <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:gradient-text transition-all duration-300 tracking-tight">{p.title}</h3>
                                        <p className="text-white/50 text-sm leading-relaxed mb-6 line-clamp-2">{p.desc}</p>

                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {p.tags.map(t => (
                                                <span key={t} className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg bg-white/5 text-white/40 border border-white/10">{t}</span>
                                            ))}
                                        </div>

                                        <a
                                            href={p.link || `/portfolio/${p.title.toLowerCase().replace(/ /g, '-')}`}
                                            target={p.link ? "_blank" : "_self"}
                                            rel={p.link ? "noopener noreferrer" : ""}
                                            className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-primary transition-colors"
                                        >
                                            View Project <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                        </a>
                                    </div>

                                    {/* Background glow on hover */}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                        style={{ background: `radial-gradient(circle at 50% 100%, ${p.color}10, transparent 70%)` }}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-navy/50 border-t border-white/5 relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple/5 blur-[120px] rounded-full" />
                <div className="container-custom text-center relative z-10">
                    <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-6">
                        Ready To Be Our Next <br />
                        <span className="gradient-text">Success Story?</span>
                    </h2>
                    <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                        We don&apos;t just build products; we build partnerships. Let&apos;s discuss how we can help your business reach its full potential.
                    </p>
                    <Magnetic>
                        <Link href="/contact" className="btn-primary">
                            Inquire Now <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </Magnetic>
                </div>
            </section>
        </div>
    )
}
