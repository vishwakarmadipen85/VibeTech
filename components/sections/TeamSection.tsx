'use client'

import Image from 'next/image'
import { Linkedin, Twitter, Github, Globe } from 'lucide-react'

const team = [
    { name: 'Anas Shaikh', role: 'Founder & CTO', image: '/ANAS.jpeg', social: { github: 'https://github.com/Blexedanas', linkedin: 'https://www.linkedin.com/in/anas-shaikh-a0ba1a2b1/' } },
    { name: 'Dipen Vishwakarma', role: 'Co-Founder & CEO', image: '/Dipen.jpeg', social: { github: 'https://github.com/vishwakarmadipen85', portfolio: 'https://dipenvishportfolio.netlify.app/', linkedin: 'https://www.linkedin.com/in/dipen-vishwakarma-976705303/' } },
    { name: 'Amaan Shaikh', role: 'UI/UX Head', image: '/Amaan.jpeg', social: { linkedin: '#', twitter: '#' } },
]

export default function TeamSection() {
    return (
        <section className="py-24 relative bg-navy overflow-hidden border-t border-white/5" id="team">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(163,9,39,0.05)_0%,transparent_70%)] pointer-events-none" />

            <div className="container-custom mx-auto relative z-10">
                <div className="text-center mb-16 reveal">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        Our Experts
                    </div>
                    <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight mb-6">
                        Meet The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Team.</span>
                    </h2>
                    <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
                        The visionary minds and technical powerhouses behind VibeTech's most successful digital ecosystems.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto reveal-up delay-200">
                    {team.map((member, idx) => (
                        <div key={idx} className="group relative">
                            {/* Magazine-style Card */}
                            <div className="relative aspect-[4/5] bg-white/5 mb-6 overflow-hidden rounded-3xl border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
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
                                    {member.social?.linkedin && (
                                        <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                                            <Linkedin className="w-4 h-4" />
                                            LinkedIn
                                        </a>
                                    )}
                                    {member.social?.github && (
                                        <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                                            <Github className="w-4 h-4" />
                                            GitHub
                                        </a>
                                    )}
                                    {/* @ts-ignore */}
                                    {member.social?.portfolio && (
                                        /* @ts-ignore */
                                        <a href={member.social.portfolio} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                                            <Globe className="w-4 h-4" />
                                            Portfolio
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
