"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShoppingBag, Users, DollarSign, ArrowRight, Store, Star, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export default function LandingPage() {
  const [shopDomain, setShopDomain] = useState("");

  const handleInstall = () => {
    if (shopDomain) {
      const domain = shopDomain.replace(/https?:\/\//, "").replace(/\/$/, "");
      window.location.href = `/signup?shop=${encodeURIComponent(domain)}`;
    } else {
      window.location.href = "/signup";
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-purple-500/30">
      <Navbar />

      {/* Hero Section */}
      <main className="relative pt-32 pb-40 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/20 rounded-[100%] blur-[100px] -z-10 mix-blend-screen animate-pulse duration-[10000ms]"></div>
        <div className="absolute top-20 left-1/2 -translate-x-[60%] w-[800px] h-[400px] bg-purple-600/20 rounded-[100%] blur-[100px] -z-10 mix-blend-screen"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 text-xs font-medium text-blue-300 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            New: Auto-Affiliate Recruitment v2.0
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 drop-shadow-2xl">
            Grow your store with <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent animate-in fade-in zoom-in duration-1000 delay-100">
              Affiliate Marketing
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Echo transforms your customers into your most powerful growth engine. Recruit, track, and pay—<span className="text-white font-medium">completely autopilot.</span>
          </p>

          <div id="install" className="max-w-md mx-auto glass p-2 rounded-2xl flex gap-2 mb-10 transition-transform hover:scale-[1.01] duration-300 ring-1 ring-white/10 focus-within:ring-blue-500/50">
            <div className="relative flex-1">
              <Store className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
              <Input
                placeholder="your-store.myshopify.com"
                className="pl-12 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-white placeholder:text-slate-600 h-12 text-base"
                value={shopDomain}
                onChange={(e) => setShopDomain(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleInstall()}
              />
            </div>
            <Button onClick={handleInstall} size="lg" className="bg-blue-600 hover:bg-blue-500 text-white h-12 px-6 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all">
              Install <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Shopify Plus Certified</div>
            <div className="flex items-center gap-2"><div className="flex"><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /><Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /></div> 5.0 Rating</div>
          </div>
        </div>

        {/* Social Proof Logostrip */}
        <div className="mt-40 border-y border-white/5 bg-black/20 backdrop-blur-sm py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-[0.2em] mb-8">Trusted by 1,000+ forward-thinking brands</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
              {/* Styled Mock Logos as Text for now */}
              <span className="text-2xl font-bold font-mono tracking-tighter text-white">ACME<span className="text-blue-500">CORP</span></span>
              <span className="text-2xl font-black italic text-white tracking-widest">NEXUS</span>
              <span className="text-2xl font-semibold text-white">stripe</span>
              <span className="text-xl font-bold text-white tracking-wide border-2 border-white p-1">VERCEL</span>
              <span className="text-2xl font-bold text-white flex gap-1"><div className="w-6 h-6 rounded-full bg-white"></div>Circle</span>
            </div>
          </div>
        </div>

        {/* Value Props / Bento Gridish */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-40">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
              Designed for hyper-growth.
            </h2>
            <p className="text-lg text-slate-400">Everything you need to scale your affiliate program without the headache.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card group">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                  <Users className="h-6 w-6 text-blue-400" />
                </div>
                <CardTitle className="text-white text-xl">Auto-Recruitment</CardTitle>
                <CardDescription className="text-slate-400 leading-relaxed mt-2">
                  Turn every customer into an affiliate instantly after checkout. No manual outreach required.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="glass-card group md:-mt-8"> {/* Stagger effect */}
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                  <ShoppingBag className="h-6 w-6 text-indigo-400" />
                </div>
                <CardTitle className="text-white text-xl">Precision Tracking</CardTitle>
                <CardDescription className="text-slate-400 leading-relaxed mt-2">
                  First-party cookies and discount code tracking ensure 100.0% attribution accuracy even on iOS.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="glass-card group">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                  <DollarSign className="h-6 w-6 text-emerald-400" />
                </div>
                <CardTitle className="text-white text-xl">Instant Payouts</CardTitle>
                <CardDescription className="text-slate-400 leading-relaxed mt-2">
                  One-click bulk payouts via PayPal or Store Credit. Keep your affiliates happy and motivated.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* Feature Spotlight: Momentum */}
        <div className="mt-40 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-transparent"></div>
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20 items-center relative z-10">
            <div className="order-2 md:order-1">
              <div className="relative rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md p-8 shadow-2xl overflow-hidden group">
                {/* Glow behind graph */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

                {/* Mock UI: Chart */}
                <div className="relative z-10">
                  <div className="flex justify-between items-end h-64 w-full gap-2">
                    {[30, 45, 55, 70, 85, 100].map((h, i) => (
                      <div key={i} className="flex-1 relative group/bar">
                        <div
                          className={`w-full rounded-t-sm transition-all duration-1000 bg-gradient-to-t ${i === 5 ? 'from-blue-600 to-purple-500 shadow-[0_0_20px_rgba(147,51,234,0.5)]' : 'from-slate-800 to-slate-700'}`}
                          style={{ height: `${h}%` }}
                        ></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4 text-xs text-slate-500 uppercase font-mono">
                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <Badge variant="outline" className="mb-6 px-3 py-1 bg-blue-500/10 text-blue-400 border-blue-500/20 backdrop-blur-md">Viral Capabilities</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Compound your revenue.</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                Organic growth is the holy grail. Echo builds a network of incentivized partners that creates a flywheel effect for your brand.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-green-500/10 p-2 rounded-lg"><Zap className="w-5 h-5 text-green-400" /></div>
                  <div>
                    <h4 className="text-white font-semibold">Zero CAC Risk</h4>
                    <p className="text-sm text-slate-500">Pay only when a sale is actually made.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-purple-500/10 p-2 rounded-lg"><TrendingUp className="w-5 h-5 text-purple-400" /></div>
                  <div>
                    <h4 className="text-white font-semibold">Exponential Reach</h4>
                    <p className="text-sm text-slate-500">Affiliates create content that lives forever.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Testimonials Marquee effect (Static for now) */}
        <div className="mt-40 mb-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Loved by pioneers.</h2>
          </div>

          <div className="flex gap-6 justify-center flex-wrap px-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="glass-card max-w-sm border-white/5 bg-white/5">
                <CardHeader className="relative">
                  <div className="absolute -top-3 left-6 bg-black border border-white/10 px-2 py-0.5 rounded text-xs text-slate-400">Verified Merchant</div>
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 text-yellow-500 fill-yellow-500" />)}
                  </div>
                  <p className="text-slate-300 italic mb-6 leading-relaxed">"The UI is absolutely stunning and the tracking is flawless. We migrated from Refersion and haven't looked back."</p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 ring-2 ring-white/10">
                      <AvatarImage src={`https://i.pravatar.cc/150?u=${i + 20}`} />
                      <AvatarFallback>U{i}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-white text-sm">Alex Rivera</div>
                      <div className="text-xs text-slate-500">CEO, TechWear</div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Big CTA */}
        <div className="mt-32 mx-4 sm:mx-8">
          <div className="max-w-5xl mx-auto rounded-[2.5rem] bg-gradient-to-b from-blue-900/50 to-black border border-white/10 p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.3),transparent_70%)] animate-pulse duration-[5000ms]"></div>

            <h2 className="relative z-10 text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight">Ready to launch?</h2>
            <p className="relative z-10 text-xl text-blue-200/80 mb-12 max-w-2xl mx-auto">
              Join the new standard of affiliate marketing. Setup takes 2 minutes.
            </p>
            <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-950 hover:bg-blue-50 text-lg px-8 h-14 rounded-full font-bold shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1" onClick={() => document.getElementById('install')?.focus()}>
                Start 14-Day Free Trial
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
