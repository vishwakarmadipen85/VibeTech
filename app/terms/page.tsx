import type { Metadata } from 'next'
import { FileText, Scale, AlertCircle, Ban, Mail, Briefcase, CreditCard, DollarSign, XCircle, ShieldCheck, User, Calendar, Info, MapPin, Phone } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Terms and Conditions | Vibe Tech Nexus',
    description: 'Vibe Tech Nexus terms and conditions — the rules and guidelines for our services and cooperation.',
}

const sections = [
    {
        icon: Scale,
        title: '1. Acceptance of Terms',
        content: `By accessing this website or engaging Vibe Tech Nexus for services, you agree to these Terms and Conditions.
All services are provided on a best-effort consultancy basis.`
    },
    {
        icon: Briefcase,
        title: '2. Scope of Services',
        content: `We provide services including but not limited to:
• Website Development
• Web Applications
• Mobile Applications
• UI/UX Design
• Software Development
• API Integrations
• Maintenance & Technical Support

Project scope will be defined in a written proposal, quotation, or agreement.`
    },
    {
        icon: CreditCard,
        title: '3. Pricing & Payment Structure',
        content: `All projects follow a structured milestone-based payment model:
• 25% advance payment — At the start of the project
• 25% payment — After Frontend completion
• 25% payment — After Backend completion
• 25% payment — After Final Deployment

Important Conditions:
• Work will not proceed to the next phase without milestone payment clearance.
• All invoices must be paid within the agreed due date.
• Delayed payments may result in suspension of work.`
    },
    {
        icon: Calendar,
        title: '4. Late Payment Clause',
        content: `If payment is overdue:
• A late fee of 2% per month may be charged on outstanding balances.
• Project work may be paused until payment is received.
• Source code, files, credentials, and deployment may be withheld until full payment clearance.`
    },
    {
        icon: XCircle,
        title: '5. Refund Policy',
        content: `Due to the nature of digital services:
• All payments are strictly non-refundable.
• Once a milestone has started, no refunds will be provided.
• Advance payments and milestone payments are final.`
    },
    {
        icon: Ban,
        title: '6. Cancellation Policy',
        content: `A. Cancellation by Client
• The initial 25% advance is non-refundable.
• Completed milestones must be paid in full.
• Work completed beyond paid milestones will be invoiced accordingly.

B. Cancellation by Vibe Tech Nexus
We may terminate or suspend services if:
• Payments are not made
• Client breaches agreement terms
• Client engages in unlawful activity
• Client fails to provide required materials

No refunds will be issued in such cases.`
    },
    {
        icon: ShieldCheck,
        title: '7. Non-Disclosure & Confidentiality',
        content: `Vibe Tech Nexus agrees to maintain confidentiality of client information, including source code, business plans, credentials, and financial information.
We will not disclose confidential information without written consent and will use it solely for project execution.
Confidentiality obligations survive project completion.`
    },
    {
        icon: Info,
        title: '8. Intellectual Property Rights',
        content: `Ownership of final deliverables transfers only after full payment.
Until full payment, all intellectual property remains with Vibe Tech Nexus.
We reserve the right to showcase completed work in our portfolio unless agreed otherwise in writing.`
    },
    {
        icon: User,
        title: '9. Client Responsibilities',
        content: `The client agrees to:
• Provide necessary content, credentials, and approvals on time
• Ensure all provided materials are lawful
• Respond to communications promptly

We are not responsible for delays caused by client inactivity.`
    },
    {
        icon: Calendar,
        title: '10. Project Timelines',
        content: `Delivery timelines depend on scope complexity, client responsiveness, and third-party dependencies.
Scope changes may result in additional charges and revised timelines.`
    },
    {
        icon: AlertCircle,
        title: '11. Disclaimer',
        content: `All services are provided “as is” and on a best-effort consultancy basis.
We do not guarantee revenue growth, SEO rankings, app store approvals, or third-party platform uptime.`
    },
    {
        icon: Scale,
        title: '12. Limitation of Liability',
        content: `Vibe Tech Nexus shall not be liable for indirect damages, business interruption, or data loss due to third-party providers.
Maximum liability shall not exceed the total amount paid for the specific project.`
    },
    {
        icon: Info,
        title: '13. Force Majeure',
        content: `We shall not be liable for delays or failure to perform due to events beyond our control, including natural disasters, government restrictions, or internet outages.`
    },
    {
        icon: Scale,
        title: '14. Governing Law & Jurisdiction',
        content: `These Terms shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts located in Surat, Gujarat, India.`
    },
]

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-[#0F172A]">
            {/* Header */}
            <section className="pt-32 pb-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#9D4EDD]/6 rounded-full blur-[100px]" />
                </div>
                <div className="container-custom relative z-10 max-w-4xl">
                    <div className="badge-orange mb-4">⟹ Legal</div>
                    <h1 className="font-display font-extrabold text-5xl md:text-6xl text-white mb-4 leading-tight">
                        Terms & <span className="gradient-text">Conditions</span>
                    </h1>
                    <p className="text-white/50 text-base">
                        Effective Date: <span className="text-white/70">March 1, 2026</span>
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="pb-20">
                <div className="container-custom max-w-4xl">
                    <div className="bg-[#1E293B]/50 border border-white/5 rounded-3xl p-8 mb-8">
                        <p className="text-white/60 leading-relaxed text-base">
                            These Terms and Conditions govern the professional relationship between <span className="text-white font-semibold">Vibe Tech Nexus</span> and its clients. By engaging our services, you agree to comply with these terms.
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
                                <div className="text-white/50 text-sm leading-relaxed whitespace-pre-line">
                                    {section.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact */}
                    <div className="mt-8 bg-gradient-to-br from-[#F47C35]/10 to-transparent border border-[#F47C35]/20 rounded-2xl p-7">
                        <h2 className="font-display font-bold text-xl text-white mb-3 tracking-tight">Contact Information</h2>
                        <p className="text-white/50 text-sm mb-6">For legal inquiries or questions regarding our terms, please contact us:</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 text-white/60 text-sm bg-white/5 p-4 rounded-xl border border-white/5">
                                <Mail className="w-5 h-5 text-[#F47C35]" />
                                <div className="flex flex-col">
                                    <span className="text-white/30 text-[10px] uppercase font-bold tracking-wider">Email</span>
                                    <a href="mailto:vibetechnexus@gmail.com" className="hover:text-white transition-colors">vibetechnexus@gmail.com</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-white/60 text-sm bg-white/5 p-4 rounded-xl border border-white/5">
                                <Phone className="w-5 h-5 text-[#F47C35]" />
                                <div className="flex flex-col">
                                    <span className="text-white/30 text-[10px] uppercase font-bold tracking-wider">Phone</span>
                                    <span>+91 85307 30065</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-white/60 text-sm bg-white/5 p-4 rounded-xl border border-white/5 md:col-span-2">
                                <MapPin className="w-5 h-5 text-[#F47C35]" />
                                <div className="flex flex-col">
                                    <span className="text-white/30 text-[10px] uppercase font-bold tracking-wider">Registered Address</span>
                                    <span>India (Global Remote Delivery)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
