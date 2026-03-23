import type { Metadata } from 'next'
import { Shield, Lock, Eye, Database, Mail, MapPin, Info, Share2, Clock, UserCheck, Cookie, ExternalLink, RefreshCw } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Privacy Policy | Vibe Tech Nexus',
    description: 'Vibe Tech Nexus privacy policy — how we collect, use, and protect your personal information.',
}

const sections = [
    {
        icon: Info,
        title: '1. Introduction',
        content: `This website is operated by Vibe Tech Nexus (“Company”, “we”, “our”, “us”).
We are committed to protecting personal data in accordance with applicable Indian laws, including the Digital Personal Data Protection Act, 2023.
By using our website or services, you consent to the collection and use of information in accordance with this Policy.`
    },
    {
        icon: Database,
        title: '2. Information We Collect',
        content: `We may collect the following information:

A. Personal Information
• Full name
• Email address
• Phone number
• Company/Business name
• Billing details
• Project requirements
• Communication records

B. Technical Information
• IP address
• Browser type
• Device information
• Cookies and analytics data`
    },
    {
        icon: Eye,
        title: '3. How We Use Your Information',
        content: `Your information is used to:
• Provide website, app, and software development services
• Communicate project updates
• Process invoices and payments
• Improve website performance
• Comply with legal obligations

We do not sell, rent, or trade your personal data.`
    },
    {
        icon: Share2,
        title: '4. Data Sharing',
        content: `We may share information with:
• Hosting providers
• Payment processors
• Cloud infrastructure providers
• Legal authorities (if required by law)

All third parties are required to maintain confidentiality and security.`
    },
    {
        icon: Clock,
        title: '5. Data Retention',
        content: `We retain personal data only as long as necessary for:
• Project completion
• Legal compliance
• Dispute resolution`
    },
    {
        icon: Lock,
        title: '6. Data Security',
        content: `We implement reasonable technical and organizational safeguards to protect your data. However, no internet transmission is completely secure, and absolute security cannot be guaranteed.`
    },
    {
        icon: UserCheck,
        title: '7. Your Rights',
        content: `Subject to Indian law, you may:
• Request access to your data
• Request correction
• Request deletion
• Withdraw consent

To exercise your rights, contact: vibetechnexus@gmail.com`
    },
    {
        icon: Cookie,
        title: '8. Cookies Policy',
        content: `Our website may use cookies and analytics tools to improve user experience. You may disable cookies via browser settings.`
    },
    {
        icon: ExternalLink,
        title: '9. Third-Party Links',
        content: `We are not responsible for privacy practices of third-party websites linked from our website.`
    },
    {
        icon: RefreshCw,
        title: '10. Policy Updates',
        content: `We reserve the right to update this Privacy Policy at any time. Continued use of our services constitutes acceptance of the updated policy.`
    },
]

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-[#0F172A]">
            {/* Header */}
            <section className="pt-32 pb-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-[#F47C35]/6 rounded-full blur-[100px]" />
                </div>
                <div className="container-custom relative z-10 max-w-4xl">
                    <div className="badge-orange mb-4">⟹ Legal</div>
                    <h1 className="font-display font-extrabold text-5xl md:text-6xl text-white mb-4 leading-tight">
                        Privacy <span className="gradient-text">Policy</span>
                    </h1>
                    <div className="flex flex-col gap-1">
                        <p className="text-white/50 text-base">
                            Effective Date: <span className="text-white/70">March 1, 2026</span>
                        </p>
                        <p className="text-white/50 text-base">
                            Website: <span className="text-white/70">https://vibetech-3d.web.app</span>
                        </p>
                        <p className="text-white/50 text-base">
                            Company: <span className="text-white/70">Vibe Tech Nexus</span>
                        </p>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="pb-20">
                <div className="container-custom max-w-4xl">
                    <div className="bg-[#1E293B]/50 border border-white/5 rounded-3xl p-8 mb-8">
                        <p className="text-white/60 leading-relaxed text-base">
                            At <span className="text-white font-semibold">Vibe Tech Nexus</span>, we are committed to protecting your privacy in accordance with the Digital Personal Data Protection Act, 2023. This policy outlines our practices regarding your personal data.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {sections.map((section, i) => (
                            <div key={i} className="bg-[#1E293B] border border-white/5 rounded-2xl p-7 hover:border-white/10 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl bg-[#F47C35]/10 border border-[#F47C35]/20 flex items-center justify-center">
                                        <section.icon className="w-5 h-5 text-[#F47C35]" />
                                    </div>
                                    <h2 className="font-display font-bold text-xl text-white">{section.title}</h2>
                                </div>
                                <div className="text-white/50 text-sm leading-relaxed whitespace-pre-line tabular-nums">
                                    {section.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact */}
                    <div className="mt-8 bg-gradient-to-br from-[#F47C35]/10 to-transparent border border-[#F47C35]/20 rounded-2xl p-7">
                        <h2 className="font-display font-bold text-xl text-white mb-3">Contact Us About Privacy</h2>
                        <p className="text-white/50 text-sm mb-4">For privacy-related inquiries or to exercise your data rights, please contact our data protection officer:</p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-white/60 text-sm">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                    <Mail className="w-4 h-4 text-[#F47C35]" />
                                </div>
                                <a href="mailto:vibetechnexus@gmail.com" className="hover:text-white transition-colors">vibetechnexus@gmail.com</a>
                            </div>
                            <div className="flex items-center gap-3 text-white/60 text-sm">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                    <MapPin className="w-4 h-4 text-[#F47C35]" />
                                </div>
                                <span>India (Global Remote Delivery)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
