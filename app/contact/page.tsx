'use client'

import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Users, Zap, ArrowRight } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'
import { motion, AnimatePresence } from 'framer-motion'
import React from 'react'
import Link from 'next/link'
import ParticleBackground from '@/components/ui/ParticleBackground'

const contactInfo = [
    { icon: Mail, label: 'Email Us', value: 'vibetechnexus@gmail.com', href: 'mailto:vibetechnexus@gmail.com', color: '#A30927' },
    { icon: Phone, label: 'Call / WhatsApp', value: '+91 85307 30065', href: 'https://wa.me/918530730065', color: '#FFFFFF' },
    { icon: MapPin, label: 'Location', value: 'India (Global Remote Delivery)', href: '#', color: '#A30927' },
]

const whyUs = [
    { icon: CheckCircle, text: '48-hour response guarantee' },
    { icon: Users, text: 'Dedicated project manager' },
    { icon: Zap, text: 'Free strategy consultation' },
]

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '', honeypot: '' })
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setError('')

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || 'Failed to send message')
            }

            setSubmitted(true)
        } catch (err: any) {
            setError(err.message || 'Something went wrong. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="bg-navy min-h-screen">
            {/* Hero */}
            <section className="pt-32 pb-16 relative overflow-hidden">
                <ParticleBackground />
                <motion.div
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"
                    animate={{
                        x: (mousePos.x - winSize.w / 2) * 0.02,
                        y: (mousePos.y - winSize.h / 2) * 0.02,
                    }}
                />
                <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
                    <div className="badge-orange mb-5 animate-breathe inline-block">⟹ Get In Touch</div>
                    <h1 className="font-display font-extrabold text-5xl md:text-7xl text-white leading-tight mb-6">
                        {"Let's Build ".split("").map((char, i) => (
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
                        {"Something ".split("").map((char, i) => (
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
                        <span className="gradient-text">Great</span>
                    </h1>
                    <p className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto reveal-up">
                        Tell us about your project. We&apos;ll get back to you within 48 hours with a tailored strategy.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="pb-24">
                <div className="container-custom grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
                    {/* Form Side */}
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-white/5 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="relative bg-white/5 border border-white/10 rounded-[2.5rem] p-10 md:p-12 overflow-hidden backdrop-blur-sm">
                            <AnimatePresence mode='wait'>
                                {submitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-16"
                                    >
                                        <div className="w-24 h-24 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-8">
                                            <CheckCircle className="w-12 h-12 text-primary" />
                                        </div>
                                        <h3 className="font-display font-extrabold text-3xl text-white mb-4">Message Sent!</h3>
                                        <p className="text-white/50 text-lg">We&apos;ll get back to you within 48 hours. <br />Check your inbox for confirmation.</p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-white/40 text-xs font-bold uppercase tracking-widest pl-1">Full Name</label>
                                                <input
                                                    required
                                                    type="text"
                                                    value={form.name}
                                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                                    placeholder="e.g. John Doe"
                                                    className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all outline-none"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-white/40 text-xs font-bold uppercase tracking-widest pl-1">Work Email</label>
                                                <input
                                                    required
                                                    type="email"
                                                    value={form.email}
                                                    onChange={e => setForm({ ...form, email: e.target.value })}
                                                    placeholder="e.g. john@company.com"
                                                    className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all outline-none"
                                                />
                                            </div>
                                        </div>
                                        {/* Hidden Honeypot field for bots */}
                                        <div className="hidden" aria-hidden="true">
                                            <input 
                                                type="text" 
                                                name="honeypot" 
                                                tabIndex={-1} 
                                                value={form.honeypot} 
                                                onChange={e => setForm({ ...form, honeypot: e.target.value })} 
                                                autoComplete="off" 
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-white/40 text-xs font-bold uppercase tracking-widest pl-1">Service Interested In</label>
                                            <select
                                                required
                                                value={form.service}
                                                onChange={e => setForm({ ...form, service: e.target.value })}
                                                className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white focus:border-primary/50 transition-all outline-none appearance-none"
                                            >
                                                <option value="" className="bg-slate-900">Select a service...</option>
                                                <option className="bg-slate-900">Website Development</option>
                                                <option className="bg-slate-900">E-Commerce Website</option>
                                                <option className="bg-slate-900">Mobile App Development</option>
                                                <option className="bg-slate-900">Maintenance (AMC)</option>
                                                <option className="bg-slate-900">UI/UX Design</option>
                                                <option className="bg-slate-900">Digital Marketing</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-white/40 text-xs font-bold uppercase tracking-widest pl-1">Your Vision</label>
                                            <textarea
                                                required
                                                rows={5}
                                                value={form.message}
                                                onChange={e => setForm({ ...form, message: e.target.value })}
                                                placeholder="Tell us about your project, goals, and timeline..."
                                                className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:border-primary/50 transition-all outline-none resize-none"
                                            />
                                        </div>
                                        {error && (
                                            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm">
                                                {error}
                                            </div>
                                        )}
                                        <Magnetic>
                                            <button 
                                                type="submit" 
                                                disabled={isSubmitting}
                                                className={`btn-primary w-full py-5 text-base shadow-primary/20 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                            >
                                                {isSubmitting ? (
                                                    <span className="flex items-center justify-center gap-2">
                                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                        Sending...
                                                    </span>
                                                ) : (
                                                    <span className="flex items-center justify-center">
                                                        Start Your Project <Send className="w-5 h-5 ml-2" />
                                                    </span>
                                                )}
                                            </button>
                                        </Magnetic>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Info Side */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <h2 className="font-display font-extrabold text-3xl text-white tracking-tight">Direct Connect</h2>
                            <div className="grid grid-cols-1 gap-4">
                                {contactInfo.map((item, idx) => (
                                    <Magnetic key={idx}>
                                        <a
                                            href={item.href}
                                            className="group flex items-start gap-5 p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all duration-300"
                                        >
                                            <div
                                                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform"
                                                style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                                            >
                                                <item.icon className="w-6 h-6" style={{ color: item.color }} />
                                            </div>
                                            <div>
                                                <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">{item.label}</p>
                                                <p className="text-white text-lg font-medium group-hover:text-primary transition-colors">{item.value}</p>
                                            </div>
                                        </a>
                                    </Magnetic>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 overflow-hidden relative group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
                            <h3 className="font-display font-bold text-xl text-white mb-6 relative z-10">Uncompromising Partnership</h3>
                            <div className="space-y-4 relative z-10">
                                {whyUs.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 group/item">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover/item:bg-primary/20 transition-colors">
                                            <item.icon className="w-5 h-5 text-primary" />
                                        </div>
                                        <span className="text-white/60 font-medium">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
