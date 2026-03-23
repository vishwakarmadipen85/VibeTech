import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata = { title: 'E-Commerce Solutions | VibeTech' }

export default function ECommercePage() {
    return (
        <ServicePageTemplate
            badge="E-Commerce Solutions"
            title="Scalable Online"
            subtitle="Marketplaces"
            color="#E8712C"
            iconName="shoppingCart"
            description="We build high-performance e-commerce platforms that offer seamless shopping experiences and robust backend management to scale your business."
            features={[
                'Custom Storefronts', 'Payment Gateway Integration', 'Inventory Management',
                'Order Tracking Systems', 'Multi-currency Support', 'Coupon & Discount Systems',
                'Mobile-First Shopping', 'Customer Analytics', 'SEO for E-commerce'
            ]}
            benefits={[
                { title: 'Conversion Focus', desc: 'Every element is designed to lead the user towards a purchase, maximizing your ROI.' },
                { title: 'Secure Payments', desc: 'Full integration with world-class payment providers ensuring safe transactions.' },
                { title: 'Easy Management', desc: 'User-friendly admin dashboards that let you manage products and orders with ease.' },
                { title: 'Global Reach', desc: 'Expand your market globally with multi-language and multi-currency capabilities.' },
                { title: 'Mobile Readiness', desc: 'Optimized for mobile shoppers who make up over 60% of online traffic.' },
                { title: 'Scalable Growth', desc: 'Platforms that handle traffic spikes during sales and grow with your inventory.' },
            ]}
            tech={['Next.js', 'Shopify', 'Stripe', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redux', 'AWS']}
            process={[
                { step: '01', title: 'Strategy', desc: 'Analyzing your market and products to define the best e-commerce architecture.' },
                { step: '02', title: 'UX Design', desc: 'Creating intuitive shopping flows and beautiful product galleries.' },
                { step: '03', title: 'Integration', desc: 'Connecting with logistics, payments, and marketing tools.' },
                { step: '04', title: 'Optimization', desc: 'Rigorous testing for speed, security, and conversion before launch.' },
            ]}
        />
    )
}
