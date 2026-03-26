'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Zap, Heart } from 'lucide-react'

const points = [
    { text: '10+ Projects Delivered', icon: CheckCircle },
    { text: 'Fast Delivery', icon: Zap },
    { text: 'Client Satisfaction', icon: Heart }
]

export default function TrustPoints() {
    return (
        <section className="py-12 relative bg-navy/50 border-y border-white/5">
            <div className="container-custom relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {points.map((point, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-colors"
                        >
                            <point.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="font-display text-xl font-bold text-white tracking-tight">
                                {point.text}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
