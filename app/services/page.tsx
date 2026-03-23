'use client'

import Link from 'next/link'
import { Globe, Smartphone, Code, Palette, Brain, Layers, ArrowRight, ShoppingCart, Bot } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'
import { motion } from 'framer-motion'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'

const services = [
    {
        icon: Globe,
        title: 'Web Development',
        href: '/services/web',
        color: '#E8712C',
        desc: 'High-performance web applications built with React, Next.js, and modern frameworks. SEO-optimized, blazing fast.',
        features: ['React / Next.js', 'REST & GraphQL APIs', 'E-commerce Solutions', 'CMS Integration'],
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2600&auto=format&fit=crop'
    },
    {
        icon: ShoppingCart,
        title: 'E-Commerce Stores',
        href: '/services/ecommerce',
        color: '#E8712C',
        desc: 'Custom online stores designed to scale your sales with secure payment and inventory management.',
        features: ['Payment Gateway', 'Order Management', 'Coupon System', 'Unlimited Products'],
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2600&auto=format&fit=crop'
    },
    {
        icon: Smartphone,
        title: 'Mobile Apps',
        href: '/services/app',
        color: '#60a5fa',
        desc: 'Native iOS & Android apps and cross-platform solutions with React Native that users love.',
        features: ['React Native', 'iOS & Android', 'Push Notifications', 'Offline Support'],
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2600&auto=format&fit=crop'
    },
    {
        icon: Code,
        title: 'Custom Software',
        href: '/services/software',
        color: '#a78bfa',
        desc: 'Bespoke enterprise software engineered for your exact workflow, scale, and business requirements.',
        features: ['ERP & CRM', 'Workflow Automation', 'Legacy Modernization', 'Cloud-Native'],
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2600&auto=format&fit=crop'
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        href: '/services/ui-ux',
        color: '#34d399',
        desc: 'Research-driven design that converts. From wireframes to polished prototypes and design systems.',
        features: ['User Research', 'Wireframing', 'Figma Prototypes', 'Design Systems'],
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2600&auto=format&fit=crop'
    },
    {
        icon: Bot,
        title: 'Digital Marketing',
        href: '/services/marketing',
        color: '#f472b6',
        desc: 'Boost your brand awareness and sales with data-driven social media and search campaigns.',
        features: ['Social Media Growth', 'SEO Strategy', 'Content Marketing', 'Ad Campaigns'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2600&auto=format&fit=crop'
    },
    {
        icon: Brain,
        title: 'AI & ML Solutions',
        href: '/services/ai-ml',
        color: '#f472b6',
        desc: 'Intelligent automation, predictive analytics, and NLP solutions that give your business a competitive edge.',
        features: ['Predictive Analytics', 'NLP & Chatbots', 'Computer Vision', 'AutoML'],
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2600&auto=format&fit=crop'
    },
    {
        icon: Layers,
        title: 'Maintenance (AMC)',
        href: '/services/amc',
        color: '#fb923c',
        desc: 'Reliable security updates, performance monitoring, and priority support for your peace of mind.',
        features: ['Security Updates', 'Monthly Backups', 'Performance Monitoring', 'Priority Support'],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2600&auto=format&fit=crop'
    },
]

export default function ServicesPage() {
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

    return (
        <div className="bg-navy min-h-screen">
            {/* Hero */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                <motion.div
                    className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"
                    animate={{
                        x: (mousePos.x - winSize.w / 2) * -0.02,
                        y: (mousePos.y - winSize.h / 2) * -0.02,
                    }}
                />
                <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
                    <div className="badge-orange mb-5 animate-breathe inline-block">⟹ Our Expertise</div>
                    <h1 className="font-display font-extrabold text-5xl md:text-7xl text-white leading-tight mb-6">
                        {"Everything You ".split("").map((char, i) => (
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
                        {"Need To ".split("").map((char, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.03 }}
                                className="char-reveal"
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                        <span className="gradient-text">Succeed Online</span>
                    </h1>
                    <p className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto reveal-up">
                        We offer a complete suite of digital services — from strategy and design to development and ongoing support.
                    </p>
                </div>
            </section>

            {/* Services grid */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((s, idx) => (
                            <motion.div
                                key={s.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative bg-navy-mid border border-white/10 rounded-[2rem] p-8 overflow-hidden hover:border-white/20 shadow-lg"
                            >
                                <Image src={s.image} alt={s.title} fill className="object-cover opacity-30 group-hover:scale-105 group-hover:opacity-50 transition-all duration-700" />
                                <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-navy/90 via-navy/60 to-transparent pointer-events-none" />

                                <Link href={s.href} className="block h-full relative z-10 flex flex-col pt-24">
                                    <div className="relative z-10 flex-1 flex flex-col items-start justify-end">
                                        <div
                                            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl backdrop-blur-md bg-opacity-70"
                                            style={{ background: `${s.color}60`, border: `1px solid ${s.color}90` }}
                                        >
                                            <s.icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h2 className="font-display font-bold text-3xl text-white mb-4 group-hover:text-primary transition-colors tracking-tight">{s.title}</h2>
                                        <p className="text-white/60 text-sm leading-relaxed mb-6 font-light">{s.desc}</p>

                                        <div className="space-y-3 mb-8 w-full">
                                            {s.features.map(f => (
                                                <div key={f} className="flex items-center gap-3 text-sm text-white/80 font-medium">
                                                    <div className="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor]" style={{ background: s.color, color: s.color }} />
                                                    <span>{f}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div
                                            className="mt-auto inline-flex items-center gap-2 text-sm font-black tracking-[0.2em] uppercase group/link"
                                            style={{ color: s.color }}
                                        >
                                            <span>Discover More</span>
                                            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding">
                <div className="container-custom max-w-4xl mx-auto">
                    <div className="relative bg-white/5 border border-white/10 rounded-[3rem] p-16 text-center overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-purple/10 opacity-50" />
                        <div className="relative z-10">
                            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-6">
                                Not Sure Which Service
                                <br />
                                <span className="gradient-text"> You Need?</span>
                            </h2>
                            <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
                                Let's have a quick strategy call. We'll help you identify the technical gaps and opportunities in your business.
                            </p>
                            <Magnetic>
                                <Link href="/contact" className="btn-primary">
                                    Book a Free Consultation <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Magnetic>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
