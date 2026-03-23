'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Star, Zap } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'
import Background3D from '@/components/ui/Background3D'

export default function HomeHero() {
    const { scrollY } = useScroll()

    return (
        <section className="relative flex items-center overflow-hidden pt-32 pb-20 bg-navy">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(163,9,39,0.05),rgba(0,0,0,1))]" />
            <div className="absolute inset-0 grid-pattern opacity-10" />
            <Background3D />

            <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-24">

                {/* Left Side: Text Content */}
                <motion.div
                    className="order-2 lg:order-1 pt-12 lg:pt-0"
                    initial={{ opacity: 1, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    style={{ y: useTransform(scrollY, [0, 1000], [0, 100]) }}
                >
                    <motion.div
                        initial={{ opacity: 1, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium mb-8 backdrop-blur-sm"
                    >
                        <Zap className="w-3.5 h-3.5 text-primary" />
                        Premium Digital Agency
                    </motion.div>

                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white leading-[0.9] tracking-tighter mb-8 max-w-4xl uppercase relative z-10 italic">
                        <motion.span
                            initial={{ opacity: 1, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.7 }}
                            className="block"
                        >
                            We Build
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 1, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.7 }}
                            className="block text-primary"
                        >
                            Vibes
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 1, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.7 }}
                            className="block text-white"
                        >
                            That Convert
                        </motion.span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 1, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.7 }}
                        className="text-white/60 text-lg md:text-xl leading-relaxed max-w-md mb-10 font-normal border-l-2 border-primary pl-6"
                    >
                        The architects of digital strategy, crafting websites, apps, and intelligent AI solutions that captivate and drive real results.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 1, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.7 }}
                        className="flex flex-wrap gap-5"
                    >
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Magnetic>
                                <Link href="/contact" className="btn-primary group relative overflow-hidden px-10 py-4 text-lg skew-x-[-10deg]">
                                    <span className="relative z-10 skew-x-[10deg] inline-block uppercase font-black">Get a Quote</span>
                                    <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                                </Link>
                            </Magnetic>
                            <Magnetic>
                                <Link href="/services" className="btn-outline group hover:bg-white hover:text-black hover:border-white transition-all duration-300 px-10 py-4 text-lg border-white/20">
                                    Our Services
                                </Link>
                            </Magnetic>
                        </div>
                    </motion.div>


                </motion.div>

                {/* Right Side: Professional Visual Element */}
                <motion.div
                    className="order-1 lg:order-2 h-[400px] lg:h-[600px] w-full relative flex justify-center items-center"
                    initial={{ opacity: 1, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    style={{ y: useTransform(scrollY, [0, 1000], [0, -50]) }}
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[85%] h-[85%] rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl overflow-hidden relative shadow-[0_0_100px_rgba(163,9,39,0.15)] flex flex-col">
                            {/* Inner abstract geometric glow */}
                            <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

                            {/* Mac OS Style Window Bar */}
                            <div className="h-10 w-full border-b border-white/5 flex items-center px-4 gap-2 bg-white/5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                                <div className="ml-auto text-xs text-white/70 font-mono">dashboard.exe</div>
                            </div>

                            {/* Content grid */}
                            <div className="flex-1 p-6 grid grid-cols-2 gap-4 relative z-10">
                                {/* Top Left: Main Metric */}
                                <div className="col-span-2 bg-white/5 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
                                    <div>
                                        <p className="text-white/70 text-[10px] uppercase tracking-wider mb-1 font-semibold">Project ROI</p>
                                        <div className="text-2xl font-bold text-white flex items-baseline gap-2">
                                            +240.5%
                                            <span className="text-primary text-[10px] font-medium leading-none px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20">BOOST</span>
                                        </div>
                                    </div>
                                    <div className="h-12 w-24">
                                        <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                                            <path
                                                d="M0,40 L10,35 L20,38 L30,25 L40,28 L50,15 L60,20 L70,8 L80,12 L90,2 L100,5"
                                                fill="none"
                                                stroke="var(--primary)"
                                                strokeWidth="3"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>

                                {/* Bottom Left: Placeholder or Empty space replaced by single large code block or metric */}
                                <div className="col-span-2 bg-[#0f172a] border border-white/5 rounded-2xl p-5 font-mono text-[10px] leading-relaxed text-primary/70 relative overflow-hidden group min-h-[160px]">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent z-10 pointer-events-none" />
                                    <motion.div
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ duration: 1, delay: 1.2 }}
                                    >
                                        <p><span className="text-pink-400">export function</span> <span className="text-yellow-200">scale</span>() {'{'}</p>
                                        <p className="pl-4"><span className="text-pink-400">const</span> metrics = <span className="text-purple-400">await</span> get();</p>
                                        <p className="pl-4"><span className="text-pink-400">if</span> (metrics.load &gt; <span className="text-orange-300">0.8</span>) {'{'}</p>
                                        <p className="pl-8 text-green-400">deployNode(Region.GLOBAL);</p>
                                        <p className="pl-4">{'}'}</p>
                                        <p>{'}'}</p>
                                    </motion.div>
                                    <motion.div
                                        className="h-full w-0.5 bg-primary/50 absolute top-0 left-2 shadow-[0_0_100px_var(--primary)]"
                                        animate={{ y: [-100, 200] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator - minimal */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70 text-xs font-medium uppercase tracking-widest"
            >
                <div className="w-5 h-8 border border-white/20 rounded-full relative">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 h-1 bg-white rounded-full absolute top-1.5 left-1/2 -translate-x-1/2"
                    />
                </div>
            </motion.div>
        </section>
    )
}
