"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Store } from "lucide-react";

export function Navbar() {
    const scrollToInstall = () => {
        const installSection = document.getElementById('install');
        if (installSection) {
            installSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.location.href = "/#install";
        }
    };

    return (
        <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
            <nav className="glass rounded-full px-6 h-14 flex items-center justify-between w-full max-w-5xl">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-[0_0_15px_rgba(59,130,246,0.5)]">E</div>
                    <span className="text-lg font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Echo</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="/features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Features</Link>
                    <Link href="/pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Pricing</Link>
                    <Link href="/roadmap" className="text-sm font-medium text-slate-400 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Roadmap</Link>
                    <Link href="/faq" className="text-sm font-medium text-slate-400 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">FAQ</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium text-slate-400 hover:text-white hidden sm:block">Login</Link>
                    <Button size="sm" onClick={scrollToInstall} className="rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-md transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                        Get Started
                    </Button>
                </div>
            </nav>
        </div>
    );
}
