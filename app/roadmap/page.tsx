"use client";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Badge } from "@/components/ui/badge";

export default function RoadmapPage() {
    const roadmap = [
        {
            quarter: "Q1 2026",
            status: "completed",
            items: ["Shopify OAuth Integration", "Basic Affiliate Portal", "Commission Tracking", "PayPal Payouts"]
        },
        {
            quarter: "Q2 2026",
            status: "in-progress",
            items: ["Email Marketing Integrations (Klaviyo)", "Custom Affiliate Links", "QR Code Generation", "Advanced Analytics Dashboard"]
        },
        {
            quarter: "Q3 2026",
            status: "planned",
            items: ["Multi-Level Marketing (MLM) Support", "Influencer Gifting Flows", "Store Credit Payouts", "Mobile App for Affiliates"]
        },
        {
            quarter: "Q4 2026",
            status: "planned",
            items: ["AI-Powered Recruitment", "Social Media Listening", "Enterprise Api Access"]
        }
    ];

    return (
        <div className="min-h-screen font-sans bg-background selection:bg-purple-500/30">
            <Navbar />

            <div className="py-32 max-w-4xl mx-auto px-4 relative">
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/10 rounded-[100%] blur-[100px] -z-10 pointer-events-none"></div>

                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Product Roadmap</h1>
                    <p className="text-xl text-slate-400">
                        Building the future of commerce, one quarter at a time.
                    </p>
                </div>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
                    {roadmap.map((q, i) => (
                        <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">

                            {/* Icon */}
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10">
                                <div className={`w-3 h-3 rounded-full ${q.status === 'completed' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]' : (q.status === 'in-progress' ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse' : 'bg-slate-500')}`}></div>
                            </div>

                            {/* Card */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-white text-lg">{q.quarter}</h3>
                                    <Badge variant="outline" className={`uppercase text-[10px] tracking-wider ${q.status === 'completed' ? 'border-green-500/20 text-green-400 bg-green-500/10' : (q.status === 'in-progress' ? 'border-blue-500/20 text-blue-400 bg-blue-500/10' : 'border-slate-700 text-slate-500')}`}>
                                        {q.status}
                                    </Badge>
                                </div>
                                <ul className="space-y-3">
                                    {q.items.map((item, idx) => (
                                        <li key={idx} className={`text-sm flex items-start gap-2 ${q.status === 'planned' ? 'text-slate-500' : 'text-slate-300'}`}>
                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-600"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
}
