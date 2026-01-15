"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Download, Filter } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AffiliatesPage() {
    const affiliates = [
        { id: 1, name: "Alice Freeman", email: "alice@example.com", tier: "VIP", sales: 154, earnings: "$2,450.00", status: "Active" },
        { id: 2, name: "John Smith", email: "john@example.com", tier: "Standard", sales: 12, earnings: "$145.00", status: "Active" },
        { id: 3, name: "Sarah Connors", email: "sarah@example.com", tier: "Gold", sales: 89, earnings: "$1,200.00", status: "Active" },
        { id: 4, name: "Mike Ross", email: "mike@example.com", tier: "Standard", sales: 5, earnings: "$45.00", status: "Pending" },
        { id: 5, name: "Jessica Pearson", email: "jessica@example.com", tier: "VIP", sales: 432, earnings: "$8,900.00", status: "Active" },
        { id: 6, name: "Harvey Specter", email: "harvey@example.com", tier: "VIP", sales: 210, earnings: "$4,500.00", status: "Active" },
        { id: 7, name: "Louis Litt", email: "louis@example.com", tier: "Gold", sales: 45, earnings: "$670.00", status: "Inactive" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Affiliates</h1>
                    <p className="text-slate-400 mt-1">Manage your partners and ambassadors.</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/20">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Affiliate
                </Button>
            </div>

            <Card className="glass-card border-white/10">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                        <Input placeholder="Search affiliates by name or email..." className="pl-10 bg-black/40 border-white/10 text-white placeholder:text-slate-600 focus-visible:ring-blue-500" />
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" className="border-white/10 bg-white/5 text-slate-300"><Filter className="w-4 h-4 mr-2" /> Filter</Button>
                        <Button variant="outline" className="border-white/10 bg-white/5 text-slate-300"><Download className="w-4 h-4 mr-2" /> Export</Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-lg overflow-hidden border border-white/5">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white/5 text-slate-400 font-medium uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4">Affiliate</th>
                                    <th className="px-6 py-4">Tier</th>
                                    <th className="px-6 py-4 text-right">Sales</th>
                                    <th className="px-6 py-4 text-right">Earnings</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {affiliates.map((aff) => (
                                    <tr key={aff.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-8 w-8 ring-1 ring-white/10">
                                                    <AvatarImage src={`https://i.pravatar.cc/150?u=${aff.id}`} />
                                                    <AvatarFallback>{aff.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-medium text-white">{aff.name}</div>
                                                    <div className="text-xs text-slate-500">{aff.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant="outline" className={`
                                  ${aff.tier === 'VIP' ? 'border-purple-500/30 text-purple-400 bg-purple-500/10' :
                                                    aff.tier === 'Gold' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10' :
                                                        'border-slate-700 text-slate-400'}
                               `}>
                                                {aff.tier}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right text-slate-300">{aff.sales}</td>
                                        <td className="px-6 py-4 text-right font-medium text-white">{aff.earnings}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex w-2 h-2 rounded-full ${aff.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : aff.status === 'Pending' ? 'bg-orange-500' : 'bg-slate-500'}`}></span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">Edit</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
