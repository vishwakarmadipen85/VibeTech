'use client'

import { useState, useRef, useEffect } from 'react'
import { CheckCircle, Globe, Clock, Zap } from 'lucide-react'

const stats = [
    { value: 20, suffix: '+', label: 'Successful Projects', icon: CheckCircle },
    { value: 2, suffix: '+', label: 'Years Experience', icon: Globe },
    { value: 24, suffix: '/7', label: 'Dedicated Support', icon: Clock },
    { value: 100, suffix: '%', label: 'Fast Delivery', icon: Zap },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const [count, setCount] = useState(0)
    const ref = useRef<HTMLDivElement>(null)
    const started = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !started.current) {
                started.current = true
                let start = 0
                const duration = 1800
                const step = Math.ceil(value / (duration / 16))
                const timer = setInterval(() => {
                    start += step
                    if (start >= value) { setCount(value); clearInterval(timer) }
                    else setCount(start)
                }, 16)
            }
        }, { threshold: 0.5 })
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [value])

    return <div ref={ref}>{count}{suffix}</div>
}

export default function StatsSection() {
    return (
        <section className="relative overflow-hidden py-24 bg-gradient-to-r from-primary-dark via-primary to-primary-dark shadow-[inset_0_0_100px_rgba(0,0,0,0.1)]">
            <div className="absolute inset-0 opacity-10 grid-pattern" />
            <div className="absolute inset-0 bg-shimmer opacity-5 blur-xl" style={{ animation: 'shimmer 10s linear infinite' }} />

            <div className="container-custom relative">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center reveal-scale">
                            <div className="stat-number text-5xl md:text-7xl text-white mb-3 flex justify-center drop-shadow-lg">
                                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <p className="text-white/90 text-sm md:text-base font-bold uppercase tracking-widest">{stat.label}</p>
                            <div className="w-12 h-1 bg-white/30 mx-auto mt-4 rounded-full" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
