import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata = { title: 'Digital Marketing | VibeTech' }

export default function MarketingPage() {
    return (
        <ServicePageTemplate
            badge="Digital Marketing"
            title="Data-Driven"
            subtitle="Brand Growth"
            color="#f472b6"
            iconName="bot"
            description="We combine creativity with analytics to build digital marketing campaigns that drive engagement, visibility, and measurable results."
            features={[
                'Social Media Management', 'Search Engine Optimization (SEO)', 'PPC Campaign Management',
                'Content Marketing Strategy', 'Email Marketing Automation', 'Brand Identity Design',
                'Performance Analytics', 'Influencer Marketing', 'Conversion Rate Optimization'
            ]}
            benefits={[
                { title: 'Targeted Reach', desc: 'Connect with your ideal customers through precision-targeted digital campaigns.' },
                { title: 'ROI Focused', desc: 'We track every penny spent to ensure you get the maximum return on your investment.' },
                { title: 'Brand Visibility', desc: 'Dominate your industry by appearing where your customers are searching and scrolling.' },
                { title: 'Engagement Strategy', desc: 'Convert passive followers into loyal brand advocates with engaging content.' },
                { title: 'Real-time Analytics', desc: 'Access transparent reports and data to see exactly how your campaigns perform.' },
                { title: 'Holistic Growth', desc: 'A multi-channel approach that covers all touchpoints of the customer journey.' },
            ]}
            tech={['Google Analytics', 'Meta Ads', 'Google Ads', 'SEMRush', 'HubSpot', 'Mailchimp', 'Canvas', 'Hootsuite']}
            process={[
                { step: '01', title: 'Audit', desc: 'Evaluating your current presence and competitor strategies.' },
                { step: '02', title: 'Strategy', desc: 'Defining KPIs and choosing the right channels for your brand.' },
                { step: '03', title: 'Execution', desc: 'Launching high-quality content and targeted advertising campaigns.' },
                { step: '04', title: 'Refinement', desc: 'Continuous testing and optimization based on real-time performance data.' },
            ]}
        />
    )
}
