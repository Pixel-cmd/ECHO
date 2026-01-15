"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Store, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login delay
        setTimeout(() => {
            setIsLoading(false);
            window.location.href = "/dashboard";
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black selection:bg-purple-500/30 overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse duration-[10000ms]"></div>
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px]"></div>

            <Card className="w-full max-w-md glass-card border-white/10 relative z-10">
                <CardHeader className="space-y-1">
                    <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_20px_rgba(59,130,246,0.5)]">E</div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-center text-white">Welcome back</CardTitle>
                    <CardDescription className="text-center text-slate-400">
                        Enter your credentials to access your dashboard
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                    <div className="grid grid-cols-1 gap-2">
                        <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white hover:text-white" onClick={() => window.location.href = '/api/auth/shopify'}>
                            <Store className="mr-2 h-4 w-4" />
                            Sign in with Shopify
                        </Button>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-black/50 px-2 text-slate-500">Or continue with</span>
                        </div>
                    </div>
                    <form onSubmit={handleLogin}>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="email" className="text-slate-300">Email</Label>
                                <Input id="email" type="email" placeholder="m@example.com" className="bg-black/50 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-blue-500" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password" className="text-slate-300">Password</Label>
                                <Input id="password" type="password" className="bg-black/50 border-white/10 text-white focus-visible:ring-blue-500" required />
                            </div>
                            <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all" disabled={isLoading}>
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Sign In"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <div className="text-center text-sm text-slate-400">
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="text-blue-400 hover:text-blue-300 hover:underline">
                            Sign up
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
