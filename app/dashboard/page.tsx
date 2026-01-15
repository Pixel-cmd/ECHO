"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";

export default function DashboardOverview() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Welcome */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
                    <p className="text-slate-400 mt-1">Here's what's happening with your affiliate program today.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10">Download Report</Button>
                    <Button className="bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]">Invite Affiliate</Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="glass-card bg-black/40 border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:bg-blue-600/20 transition-all duration-500"></div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-blue-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">$45,231.89</div>
                        <p className="text-xs text-blue-400 flex items-center mt-1">
                            <ArrowUpRight className="w-3 h-3 mr-1" /> +20.1% from last month
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card bg-black/40 border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:bg-purple-600/20 transition-all duration-500"></div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Active Affiliates</CardTitle>
                        <Users className="h-4 w-4 text-purple-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">2,350</div>
                        <p className="text-xs text-purple-400 flex items-center mt-1">
                            <ArrowUpRight className="w-3 h-3 mr-1" /> +180 this week
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card bg-black/40 border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/10 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:bg-emerald-600/20 transition-all duration-500"></div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">ROI</CardTitle>
                        <TrendingUp className="h-4 w-4 text-emerald-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">14.2x</div>
                        <p className="text-xs text-emerald-400 flex items-center mt-1">
                            <ArrowUpRight className="w-3 h-3 mr-1" /> All-time high
                        </p>
                    </CardContent>
                </Card>

                <Card className="glass-card bg-black/40 border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:bg-orange-600/20 transition-all duration-500"></div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Pending Payouts</CardTitle>
                        <DollarSign className="h-4 w-4 text-orange-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">$1,420.00</div>
                        <p className="text-xs text-slate-500 flex items-center mt-1">
                            Next payout: Oct 31
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Chart Section Mock */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="col-span-2 glass-card border-white/10">
                    <CardHeader>
                        <CardTitle className="text-white">Revenue Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full bg-white/5 rounded-xl flex items-end justify-between p-4 gap-2 relative overflow-hidden">
                            {/* Mock Graph Bars */}
                            {[35, 45, 30, 60, 55, 75, 50, 65, 80, 70, 90, 100].map((h, i) => (
                                <div key={i} className="flex-1 group relative">
                                    <div className="absolute bottom-0 w-full rounded-t-sm bg-gradient-to-t from-blue-900/40 to-blue-500/50 hover:from-blue-600 hover:to-purple-500 transition-all duration-300" style={{ height: `${h}%` }}></div>
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black border border-white/10 text-xs text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                        ${h * 150}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1 glass-card border-white/10">
                    <CardHeader>
                        <CardTitle className="text-white">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {[
                            { u: "Alice Freeman", a: "referred a sale", v: "+$120.00", t: "2m ago" },
                            { u: "John Smith", a: "joined program", v: "", t: "15m ago" },
                            { u: "Sarah Connors", a: "requested payout", v: "$450.00", t: "1h ago" },
                            { u: "Mike Ross", a: "referred a sale", v: "+$65.50", t: "3h ago" },
                            { u: "Jessica Pearson", a: "upgraded tier", v: "VIP", t: "5h ago" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between border-b border-white/5 last:border-0 pb-4 last:pb-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white">
                                        {item.u.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm text-white font-medium">{item.u}</p>
                                        <p className="text-xs text-slate-500">{item.a}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium text-emerald-400">{item.v}</p>
                                    <p className="text-xs text-slate-600">{item.t}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
