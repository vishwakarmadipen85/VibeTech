import ServicePageTemplate from '@/components/ServicePageTemplate'

export const metadata = { title: 'Maintenance (AMC) | VibeTech' }

export default function AmcPage() {
    return (
        <ServicePageTemplate
            badge="Maintenance (AMC)"
            title="Premium Support"
            subtitle="& Performance"
            color="#fb923c"
            iconName="layers"
            description="Peace of mind through proactive maintenance, security audits, and continuous performance monitoring for your digital assets."
            features={[
                '24/7 Uptime Monitoring', 'Proactive Security Patches', 'Monthly Data Backups',
                'Performance Optimization', 'Priority Technical Support', 'System Health Reports',
                'Cloud Infrastructure Management', 'Database Maintenance', 'Platform Version Updates'
            ]}
            benefits={[
                { title: 'Proactive Security', desc: 'We identify and patch vulnerabilities before they can be exploited.' },
                { title: 'Uninterrupted Uptime', desc: 'Minimize downtime with constant monitoring and rapid incident response.' },
                { title: 'Peak Performance', desc: 'Regular audits and optimizations keep your system running at maximum speed.' },
                { title: 'Data Integrity', desc: 'Encrypted, automated backups ensure your business data is always safe.' },
                { title: 'Expert Guidance', desc: 'Direct access to senior developers for technical consulting and advice.' },
                { title: 'Predictable Costs', desc: 'Fixed monthly fees that prevent expensive emergency repair bills later.' },
            ]}
            tech={['AWS CloudWatch', 'Sentry', 'Datadog', 'GitHub Actions', 'Docker', 'Kubernetes', 'Cloudflare']}
            process={[
                { step: '01', title: 'Onboarding', desc: 'Full audit of your existing infrastructure and security protocols.' },
                { step: '02', title: 'Monitoring', desc: 'Setting up automated alerts and tracking systems for all services.' },
                { step: '03', title: 'Maintenance', desc: 'Scheduled weekly and monthly updates and performance tuning.' },
                { step: '04', title: 'Reporting', desc: 'Transparent monthly reports detailing uptime, security, and actions taken.' },
            ]}
        />
    )
}
