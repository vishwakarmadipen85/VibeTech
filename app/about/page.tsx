'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Target, Heart, Lightbulb, Shield, Award, Users, TrendingUp, CheckCircle, Github, Globe, Linkedin } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'
import { motion } from 'framer-motion'
import React, { useState, useEffect } from 'react'

const values = [
    { icon: Target, title: 'Mission-Driven', desc: 'Every line of code serves your business goals.' },
    { icon: Heart, title: 'Client-First', desc: 'Your success is the only metric that matters to us.' },
    { icon: Lightbulb, title: 'Innovation', desc: 'We embrace emerging tech to keep you ahead.' },
    { icon: Shield, title: 'Quality', desc: 'We ship zero-compromise, production-ready code.' },
]

const team = [
    { name: 'Anas Shaikh', image: '/ANAS.jpeg', role: 'Founder & CTO', color: 'hsl(260, 70%, 65%)', social: { github: 'https://github.com/Blexedanas', portfolio: 'https://anasportfoliio.web.app/', linkedin: 'https://www.linkedin.com/in/anas-shaikh-a0ba1a2b1/' } },
    { name: 'Dipen Vishwakarma', image: '/Dipen.png', role: 'Co-Founder & CEO', color: 'hsl(20, 70%, 55%)', social: { github: 'https://github.com/vishwakarmadipen85', portfolio: 'https://dipenvishportfolio.netlify.app/', linkedin: 'https://www.linkedin.com/in/dipen-vishwakarma-976705303/' } },
    { name: 'Amaan Shaikh', image: '/Amaan.jpeg', role: 'UI/UX Head', color: 'hsl(200, 70%, 55%)', social: { github: 'https://github.com/amaanshaiikh', linkedin: 'https://www.linkedin.com/in/amaan-shaikh-781358326/' } },
]


export default function AboutPage() {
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
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"
                    animate={{
                        x: (mousePos.x - winSize.w / 2) * 0.02,
                        y: (mousePos.y - winSize.h / 2) * 0.02,
                    }}
                />
                <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
                    <div className="badge-orange mb-5 animate-breathe inline-block">⟹ About VibeTech</div>
                    <h1 className="font-display font-extrabold text-5xl md:text-7xl text-white leading-[1.1] mb-6 tracking-tight">
                        {"We Build Digital ".split("").map((char, i) => (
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
                        <span className="gradient-text">Experiences</span>
                        <br />
                        {"That Matter".split("").map((char, i) => (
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
                    </h1>
                    <p className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto mb-10 reveal-up">
                        VibeTech is a premium digital agency founded on the belief that great technology should be accessible to every ambitious business. We combine design thinking with engineering excellence.
                    </p>
                    <Magnetic>
                        <Link href="/contact" className="btn-primary">
                            Work With Us <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </Magnetic>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-navy/50 border-y border-white/5">
                <div className="container-custom grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10">
                    {[
                        { n: '20+', l: 'Projects', i: CheckCircle },
                        { n: '20+', l: 'Clients', i: Users },
                        { n: '2+', l: 'Years', i: Award },
                        { n: '8+', l: 'Team', i: TrendingUp },
                    ].map(({ n, l, i: Icon }, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                                <Icon className="w-7 h-7 text-primary" />
                            </div>
                            <div className="font-display font-extrabold text-4xl gradient-text mb-1">{n}</div>
                            <p className="text-white/50 text-sm font-medium tracking-wide uppercase">{l}</p>
                        </motion.div>
                    ))}
                </div>
            </section>




            {/* Values */}
            <section className="section-padding relative">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <div className="badge-orange mb-4">⟹ Our Core Pillars</div>
                        <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white">
                            What We <span className="gradient-text">Stand For</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, idx) => (
                            <motion.div
                                key={v.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white/5 border border-white/10 rounded-3xl p-8 card-hover group text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300">
                                    <v.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight">{v.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Team */}
            <section className="section-padding relative">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <div className="badge-orange mb-4">⟹ Brains Behind VibeTech</div>
                        <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white">
                            The <span className="gradient-text">Experts</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto">
                        {team.map((member, idx) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative"
                            >
                                {/* Magazine-style Card */}
                                <div className="relative aspect-[4/5] bg-white/5 mb-6 overflow-hidden rounded-3xl border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700">
                                    {/* @ts-ignore */}
                                    {member.image ? (
                                        <Image
                                            /* @ts-ignore */
                                            src={member.image}
                                            alt={member.name}
                                            fill
                                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center font-display text-7xl text-white/20 uppercase bg-black">
                                            {member.name[0]}
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

                                    {/* Floating Role Badge */}
                                    <div className="absolute bottom-6 left-6 right-6">
                                        <h3 className="font-display font-black text-3xl text-white uppercase tracking-tighter mb-1 mt-auto">
                                            {member.name}
                                        </h3>
                                        <div className="flex items-center gap-3">
                                            <div className="h-[1px] w-8 bg-primary" />
                                            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">{member.role}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="px-2">
                                    <div className="flex flex-wrap items-center gap-6">
                                        {/* @ts-ignore */}
                                        {member.social?.linkedin && (
                                            /* @ts-ignore */
                                            <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                                                <Linkedin className="w-4 h-4" />
                                                LinkedIn
                                            </a>
                                        )}
                                        {/* @ts-ignore */}
                                        {member.social?.github && (
                                            /* @ts-ignore */
                                            <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                                                <Github className="w-4 h-4" />
                                                GitHub
                                            </a>
                                        )}
                                        {/* @ts-ignore */}
                                        {member.social?.portfolio && (
                                            /* @ts-ignore */
                                            <a href={member.social.portfolio} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                                                <Globe className="w-4 h-4" />
                                                Portfolio
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Presence */}
            <section className="section-padding relative bg-black/10">
                <div className="container-custom text-center">
                    <div className="badge-orange mb-4">⟹ Global Reach</div>
                    <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-16">
                        Operating <span className="gradient-text">Worldwide</span>
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { city: 'India', address: 'Global Remote Delivery', phone: '+91 85307 30065' },
                            { city: 'WhatsApp', address: 'Available 24/7 for Inquiry', phone: '+91 85307 30065' },
                            { city: 'Email', address: 'Official Correspondence', phone: 'vibetechnexus@gmail.com' }
                        ].map((loc, i) => (
                            <motion.div
                                key={loc.city}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors"
                            >
                                <div className="text-4xl mb-4">📍</div>
                                <h3 className="font-display font-bold text-2xl text-white mb-2">{loc.city}</h3>
                                <p className="text-white/50 text-sm mb-4">{loc.address}</p>
                                <a href={`tel:${loc.phone}`} className="text-primary font-bold hover:underline">{loc.phone}</a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Careers CTA */}
            <section className="section-padding bg-navy/50 border-t border-white/5">
                <div className="container-custom text-center max-w-3xl mx-auto">
                    <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-6">
                        Ready To <span className="gradient-text">Build The Future?</span>
                    </h2>
                    <p className="text-white/50 text-lg mb-10 leading-relaxed">
                        We&apos;re always looking for world-class talent to join our mission. Explore our open roles or just reach out.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <Magnetic>
                            <Link href="/contact" className="btn-primary">
                                Join Our Team <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </Magnetic>
                        <Magnetic>
                            <Link href="/services" className="btn-outline">
                                View Our Services
                            </Link>
                        </Magnetic>
                    </div>
                </div>
            </section>
        </div>
    )
}
