import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Magnetic from '@/components/ui/Magnetic'

export default function CtaBannerSection() {
    return (
        <section className="py-24 relative overflow-hidden mx-4 md:mx-8 mb-12 rounded-[2.5rem] bg-navy-mid border border-white/5 reveal-up">
            {/* Subtle mesh/noise background instead of aggressive spinning shapes */}
            <div className="absolute inset-0 bg-noise opacity-[0.03]" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

            <div className="container-custom relative z-10 text-center">
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 text-white/80 text-sm font-medium mb-8">
                    <span className="w-2 h-2 rounded-full bg-primary relative animate-pulse" />
                    Available for New Projects
                </div>

                <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight tracking-tight">
                    Ready to Build Something <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">Extraordinary?</span>
                </h2>

                <p className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                    Let&apos;s turn your vision into reality. We partner with ambitious brands to create digital experiences that perform.
                </p>

                <Magnetic>
                    <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-primary text-white hover:bg-primary-dark transition-colors rounded-full py-4 px-10 text-base font-semibold shadow-xl shadow-primary/20 group">
                        Start Your Project
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Magnetic>
            </div>
        </section>
    )
}
