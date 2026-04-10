import HomeHero from '@/components/sections/HomeHero'
import TrustPoints from '@/components/sections/TrustPoints'
import TechMarquee from '@/components/sections/TechMarquee'
import ServicesSection from '@/components/sections/ServicesSection'
import WhyUsStackingCards from '@/components/sections/WhyUsStackingCards'
import PortfolioSection from '@/components/sections/PortfolioSection'
// import PricingSection from '@/components/sections/PricingSection'
import CtaBannerSection from '@/components/sections/CtaBannerSection'
import ObserverProvider from '@/components/providers/ObserverProvider'

export default function Home() {
    return (
        <ObserverProvider>
            <main className="bg-navy relative min-h-screen">
                <HomeHero />
                <TrustPoints />
                <div className="grid-line-gradient" />
                <TechMarquee />
                <ServicesSection />
                <WhyUsStackingCards />
                <PortfolioSection />
                {/* <PricingSection /> */}
                <CtaBannerSection />
                
                {/* SEO Link */}
                <div className="container-custom py-8 border-t border-white/5 opacity-50 hover:opacity-100 transition-opacity">
                    <a href="/digital-marketing-agency-virar" className="text-sm text-white/50 hover:text-primary transition-colors">
                        Digital Marketing in Virar
                    </a>
                </div>
            </main>
        </ObserverProvider>
    )
}
