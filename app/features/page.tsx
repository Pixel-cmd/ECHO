"use client";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, TrendingUp, Users, ShieldCheck, Globe, BarChart3 } from "lucide-react";

export default function FeaturesPage() {
    const features = [
        {
            icon: <Users className="h-6 w-6 text-blue-400" />,
            color: "from-blue-500/20 to-blue-600/5",
            title: "Automated Recruitment",
            description: "Automatically invite your best customers to become affiliates directly from the checkout page or via email flows."
        },
        {
            icon: <TrendingUp className="h-6 w-6 text-purple-400" />,
            color: "from-purple-500/20 to-purple-600/5",
            title: "Viral Momentum",
            description: "Create loop mechanics where every sale potentially generates a new marketer for your brand."
        },
        {
            icon: <ShieldCheck className="h-6 w-6 text-emerald-400" />,
            color: "from-emerald-500/20 to-emerald-600/5",
            title: "Fraud Protection",
            description: "Smart detection of self-referrals and suspicious clicks ensures you only pay for legitimate sales."
        },
        {
            icon: <Globe className="h-6 w-6 text-cyan-400" />,
            color: "from-cyan-500/20 to-cyan-600/5",
            title: "Multi-Currency Support",
            description: "Works seamlessly with Shopify Markets to support international affiliates and payouts."
        },
        {
            icon: <BarChart3 className="h-6 w-6 text-orange-400" />,
            color: "from-orange-500/20 to-orange-600/5",
            title: "Deep Analytics",
            description: "Track which affiliates are driving the most revenue, retention, and new customer acquisition."
        },
        {
            icon: <Zap className="h-6 w-6 text-yellow-400" />,
            color: "from-yellow-500/20 to-yellow-600/5",
            title: "Instant Setup",
            description: "No code required. Installs in one click and integrates directly with your ShopifyAdmin."
        }
    ];

    return (
        <div className="min-h-screen font-sans selection:bg-purple-500/30 bg-background">
            <Navbar />

            {/* Header */}
            <div className="py-32 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/10 rounded-[100%] blur-[120px] -z-10 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                    <Badge variant="outline" className="mb-6 px-3 py-1 bg-white/5 text-blue-300 border-white/10 backdrop-blur-md pb-1.5">Capabilities</Badge>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white drop-shadow-lg">
                        Tools for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">hyper-scale.</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Echo isn't just a tracking tool. It's a complete growth engine designed to turn your customers into your most valuable marketing channel.
                    </p>
                </div>
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto px-4 pb-32">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <Card key={i} className="bg-white/5 border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors group">
                            <CardHeader>
                                <div className={`mb-6 w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${f.color} border border-white/5 group-hover:scale-110 transition-transform duration-300`}>
                                    {f.icon}
                                </div>
                                <CardTitle className="text-xl text-white">{f.title}</CardTitle>
                                <CardDescription className="text-base mt-3 text-slate-400 leading-relaxed">{f.description}</CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
}
