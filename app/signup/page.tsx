"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

export default function SignupPage() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate signup delay
        setTimeout(() => {
            setIsLoading(false);
            window.location.href = "/dashboard";
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black selection:bg-purple-500/30 overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute bottom-1/2 right-1/2 translate-x-1/2 translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse duration-[10000ms]"></div>
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]"></div>

            <Card className="w-full max-w-md glass-card border-white/10 relative z-10">
                <CardHeader className="space-y-1">
                    <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_20px_rgba(59,130,246,0.5)]">E</div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-center text-white">Create an account</CardTitle>
                    <CardDescription className="text-center text-slate-400">
                        Start your 14-day free trial today
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSignup}>
                        <div className="grid gap-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="first-name" className="text-slate-300">First name</Label>
                                    <Input id="first-name" placeholder="John" className="bg-black/50 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-blue-500" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="last-name" className="text-slate-300">Last name</Label>
                                    <Input id="last-name" placeholder="Doe" className="bg-black/50 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-blue-500" required />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email" className="text-slate-300">Email</Label>
                                <Input id="email" type="email" placeholder="m@example.com" className="bg-black/50 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-blue-500" required />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="shop" className="text-slate-300">Shopify URL (Optional)</Label>
                                <Input id="shop" type="text" placeholder="store.myshopify.com" className="bg-black/50 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-blue-500" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password" className="text-slate-300">Password</Label>
                                <Input id="password" type="password" className="bg-black/50 border-white/10 text-white focus-visible:ring-blue-500" required />
                            </div>
                            <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all" disabled={isLoading}>
                                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Create Account"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <div className="text-center text-sm text-slate-400">
                        Already have an account?{" "}
                        <Link href="/login" className="text-blue-400 hover:text-blue-300 hover:underline">
                            Sign in
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}
