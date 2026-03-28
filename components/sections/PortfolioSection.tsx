'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

const portfolio = [
    {
        title: 'Auto Portfolio Maker',
        category: 'Web App',
        tags: ['React', 'Tailwind', 'AI'],
        color: '#8b5cf6',
        problem: '[Problem]: Developers spend too much time building and updating text-heavy portfolios.',
        solution: '[Solution]: Deployed a streamlined generator for building interactive web portfolios instantly.',
        link: 'https://vibeportfoliomaker.netlify.app/',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Dessi Chaska',
        category: 'Web',
        tags: ['React', 'Firebase', 'Tailwind'],
        color: '#f97316',
        problem: '[Problem]: Needed a modern digital presence to streamline food ordering.',
        solution: '[Solution]: Developed a premium food ordering website with a smart payment overview.',
        link: 'https://dessichaska.web.app/',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Stepper Shoes',
        category: 'Web',
        tags: ['Next.js', 'E-commerce', 'Tailwind'],
        color: '#A30927',
        problem: '[Problem]: Legacy e-commerce platform had poor conversion rates and UX.',
        solution: '[Solution]: Built a premium, sustainable footwear platform focused on conscious comfort.',
        link: 'https://jocular-centaur-ef899b.netlify.app/',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Layered Love',
        category: 'Web',
        tags: ['React', 'Firebase', 'Tailwind'],
        color: '#FF69B4',
        problem: '[Problem]: Required an engaging platform to showcase custom cake designs.',
        solution: '[Solution]: Created an interactive web application with seamless user experience.',
        link: 'https://layerredlove.web.app/',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'Resume Maker',
        category: 'Web',
        tags: ['React', 'Firebase', 'Tailwind'],
        color: '#4B9CD3',
        problem: '[Problem]: Users struggled to create ATS-friendly resumes quickly.',
        solution: '[Solution]: Designed a professional resume building tool for polished CVs.',
        link: 'https://autoresumemaker.netlify.app/',
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2600&auto=format&fit=crop'
    },
    {
        title: 'AttendanceIO',
        category: 'AI',
        tags: ['React', 'Face Recognition', 'Analytics'],
        color: '#22d3ee',
        problem: '[Problem]: Manual attendance tracking was prone to errors and time-consuming.',
        solution: '[Solution]: Deployed an AI-powered attendance system with face recognition.',
        link: 'https://attendence-syatem-app.web.app/',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2600&auto=format&fit=crop'
    }
]

export default function PortfolioSection() {
    const [activePortfolioTab, setActivePortfolioTab] = useState('All')

    return (
        <section className="py-24 bg-navy relative border-t border-white/5">
            <div className="container-custom relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-0 mb-16 reveal">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-6 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-primary" />
                            Our Selected Work
                        </div>
                        <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-5xl text-white leading-tight tracking-tight">
                            Projects That <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Define Excellence</span>
                        </h2>
                    </div>
                    <Link href="/portfolio" className="inline-flex items-center gap-2 text-white/80 hover:text-white mt-4 md:mt-0 group pb-1 border-b border-white/20 hover:border-white transition-colors">
                        <span className="font-semibold">View All Case Studies</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Filter tabs */}
                <div className="flex overflow-x-auto gap-3 mb-12 reveal pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap md:overflow-visible [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {['All', 'Web', 'Web App', 'Mobile', 'AI'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActivePortfolioTab(tab)}
                            className={`whitespace-nowrap flex-shrink-0 px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activePortfolioTab === tab
                                ? 'bg-primary text-white shadow-md md:scale-105'
                                : 'bg-white/5 text-white/80 border border-white/5 hover:border-white/20 hover:text-white shadow-sm'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Standard Portfolio Grid */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {portfolio.filter(p => activePortfolioTab === 'All' || p.category === activePortfolioTab).map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 1, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="group relative bg-navy-mid rounded-3xl p-6 sm:p-8 border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden flex flex-col"
                        >
                            {/* Subtle Hover Glow behind card */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            {/* 3D Thumbnail Container */}
                            <div className="h-48 rounded-2xl mb-8 relative flex items-center justify-center transition-all duration-700 [perspective:1000px] group-hover:z-10 bg-slate-800">
                                <div
                                    className="w-full h-full rounded-2xl relative overflow-hidden flex items-center justify-center transition-all duration-700 group-hover:[transform:rotateX(10deg)_rotateY(-10deg)_translateZ(20px)] shadow-lg group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-white/5"
                                >
                                    <Image src={item.image} alt={item.title} fill className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-60 pointer-events-none" />
                                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
                                    <h3 className="absolute bottom-4 left-4 text-2xl font-display font-bold text-white tracking-widest uppercase drop-shadow-md z-10">{item.category}</h3>
                                    {/* 3D lighting reflection */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20" />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {item.tags.map(tag => (
                                    <span key={tag} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/5 text-white/80 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>

                            <div className="flex-1 mb-8 space-y-4">
                                <div>
                                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1 block">The Problem</span>
                                    <p className="text-white/70 text-sm leading-relaxed font-light">
                                        {item.problem}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1 block">The Solution</span>
                                    <p className="text-white/70 text-sm leading-relaxed font-light">
                                        {item.solution}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-auto">
                                <a href={item.link || "#"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                                    View Project <ArrowUpRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
