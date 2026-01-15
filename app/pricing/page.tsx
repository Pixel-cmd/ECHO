"use client";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function PricingPage() {
    return (
        <div className="min-h-screen font-sans selection:bg-purple-500/30 bg-background">
            <Navbar />

            <div className="py-32 max-w-7xl mx-auto px-4 text-center relative">
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-900/20 rounded-[100%] blur-[120px] -z-10 pointer-events-none"></div>

                <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Transparent pricing.</h1>
                <p className="text-xl text-slate-400 mb-20 max-w-2xl mx-auto">
                    Start for free, scale as you grow. No hidden transaction fees on our Pro plans.
                </p>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Starter */}
                    <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col hover:border-white/20 transition-colors">
                        <h3 className="text-lg font-medium text-slate-300 mb-2">Starter</h3>
                        <div className="text-4xl font-bold text-white mb-4">Free</div>
                        <p className="text-sm text-slate-500 mb-8">Perfect for new stores getting started.</p>

                        <ul className="space-y-4 mb-8 flex-1 text-left">
                            <li className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-emerald-500 bg-emerald-500/10 rounded-full p-1" /> Up to 50 Affiliates</li>
                            <li className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-emerald-500 bg-emerald-500/10 rounded-full p-1" /> 5% Transaction Fee</li>
                            <li className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-emerald-500 bg-emerald-500/10 rounded-full p-1" /> Unlimited Clicks</li>
                            <li className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-emerald-500 bg-emerald-500/10 rounded-full p-1" /> Basic Dashboard</li>
                        </ul>

                        <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/10 hover:text-white">Get Started</Button>
                    </div>

                    {/* Pro */}
                    <div className="relative bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-blue-500/50 flex flex-col shadow-[0_0_40px_rgba(59,130,246,0.15)] scale-105 z-10">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg tracking-wide uppercase">Most Popular</div>
                        <h3 className="text-lg font-medium text-blue-400 mb-2">Growth</h3>
                        <div className="text-5xl font-bold text-white mb-4">$49<span className="text-lg font-normal text-slate-500">/mo</span></div>
                        <p className="text-sm text-slate-400 mb-8">For scaling brands needing serious momentum.</p>

                        <ul className="space-y-4 mb-8 flex-1 text-left">
                            <li className="flex items-center gap-3 text-white"><Check className="w-5 h-5 text-blue-400 bg-blue-500/20 rounded-full p-1" /> Unlimited Affiliates</li>
                            <li className="flex items-center gap-3 text-white"><Check className="w-5 h-5 text-blue-400 bg-blue-500/20 rounded-full p-1" /> 0% Transaction Fees</li>
                            <li className="flex items-center gap-3 text-white"><Check className="w-5 h-5 text-blue-400 bg-blue-500/20 rounded-full p-1" /> Branded Portal</li>
                            <li className="flex items-center gap-3 text-white"><Check className="w-5 h-5 text-blue-400 bg-blue-500/20 rounded-full p-1" /> Auto-Payouts (PayPal)</li>
                            <li className="flex items-center gap-3 text-white"><Check className="w-5 h-5 text-blue-400 bg-blue-500/20 rounded-full p-1" /> Priority Support</li>
                        </ul>

                        <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white h-12 rounded-xl text-base shadow-lg shadow-blue-900/20">Start 14-Day Trial</Button>
                    </div>

                    {/* Enterprise */}
                    <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col hover:border-white/20 transition-colors">
                        <h3 className="text-lg font-medium text-slate-300 mb-2">Enterprise</h3>
                        <div className="text-4xl font-bold text-white mb-4">$199<span className="text-lg font-normal text-slate-500">/mo</span></div>
                        <p className="text-sm text-slate-500 mb-8">Custom solutions for high-volume merchants.</p>

                        <ul className="space-y-4 mb-8 flex-1 text-left">
                            <li className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-slate-400 bg-white/10 rounded-full p-1" /> Custom Contracts</li>
                            <li className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-slate-400 bg-white/10 rounded-full p-1" /> Dedicated Success Mgr</li>
                            <li className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-slate-400 bg-white/10 rounded-full p-1" /> Multiple Stores</li>
                        </ul>

                        <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/10 hover:text-white">Contact Sales</Button>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
