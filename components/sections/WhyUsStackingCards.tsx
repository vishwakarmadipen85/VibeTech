'use client'

import { motion } from 'framer-motion'
import { Clock, Shield, Layers, DollarSign } from 'lucide-react'

const cards = [
    {
        id: 1,
        title: 'Deliver On Time',
        desc: 'We respect your deadlines. Our agile methodology ensures your products reach the market fast, without compromising on quality or functionality.',
        icon: Clock,
        color: '#A30927'
    },
    {
        id: 2,
        title: 'Security',
        desc: 'Uncompromising data protection. We build robust architectures that keep your digital assets and user information safe from day one.',
        icon: Shield,
        color: '#FFFFFF'
    },
    {
        id: 3,
        title: 'Flexible Solutions',
        desc: 'Scalable and adaptable technology that grows with your business needs. We design ecosystems that can pivot when you do.',
        icon: Layers,
        color: '#A30927'
    },
    {
        id: 4,
        title: 'Affordable Pricing',
        desc: 'Premium quality doesn\'t always mean premium pricing. Get highly competitive rates that deliver exceptional ROI for your business.',
        icon: DollarSign,
        color: '#FFFFFF'
    }
]

export default function WhyUsSection() {
    return (
        <section className="py-12 md:py-24 px-4 md:px-0 relative bg-navy-mid border-t border-white/5" id="why-us">
            {/* Background ambient glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(163,9,39,0.05)_0%,transparent_70%)] pointer-events-none" />

            <div className="container-custom mx-auto relative z-10">

                <div className="flex flex-col md:flex-row items-center md:items-end justify-between text-center md:text-left gap-8 mb-12 md:mb-16 reveal">
                    <div className="max-w-2xl flex flex-col items-center md:items-start">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-6 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-primary" />
                            IT Solutions
                        </div>
                        <h2 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
                            Features That <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Drive Success.</span>
                        </h2>
                    </div>
                    <p className="text-white/80 text-base md:text-xl font-light leading-relaxed max-w-md pb-2 mt-4 md:mt-0">
                        We engineer digital ecosystems that define industry standards and provide measurable value to your business.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 reveal-up delay-200">
                    {cards.map((card, i) => (
                        <div
                            key={card.id}
                            className="group bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all duration-500 rounded-[2rem] p-8 md:p-10 flex flex-col justify-between overflow-hidden relative"
                        >
                            {/* Subtle hover gradient */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none"
                                style={{ background: `radial-gradient(circle at 100% 100%, ${card.color}, transparent 60%)` }}
                            />

                            <div className="flex justify-between items-start mb-12 relative z-10">
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center border transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                                    style={{ backgroundColor: `${card.color}15`, borderColor: `${card.color}30` }}
                                >
                                    <card.icon className="w-8 h-8" style={{ color: card.color }} />
                                </div>
                                <span className="text-white/10 font-display font-bold text-6xl leading-none group-hover:text-white/20 transition-colors">
                                    0{card.id}
                                </span>
                            </div>

                            <div className="relative z-10">
                                <h3 className="font-display font-bold text-2xl text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/60 transition-all">
                                    {card.title}
                                </h3>
                                <p className="text-white/80 text-base md:text-lg leading-relaxed font-light">
                                    {card.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
