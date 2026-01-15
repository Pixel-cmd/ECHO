"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, CheckCircle2, Clock } from "lucide-react";

export default function PayoutsPage() {
    const payouts = [
        { id: "#PY-8821", affiliate: "Alice Freeman", amount: "$450.00", method: "PayPal", status: "Ready", date: "Oct 30, 2025" },
        { id: "#PY-8822", affiliate: "Sarah Connors", amount: "$1,200.00", method: "Bank Transfer", status: "Processing", date: "Oct 29, 2025" },
        { id: "#PY-8823", affiliate: "Jessica Pearson", amount: "$890.00", method: "Tremendous (Gift Card)", status: "Paid", date: "Oct 28, 2025" },
        { id: "#PY-8824", affiliate: "Harvey Specter", amount: "$2,100.00", method: "PayPal", status: "Paid", date: "Oct 25, 2025" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Payouts</h1>
                    <p className="text-slate-400 mt-1">Review and process affiliate commissions.</p>
                </div>
                <div className="flex gap-3">
                    <div className="text-right mr-4 hidden sm:block">
                        <div className="text-xs text-slate-400">Total Pending</div>
                        <div className="text-xl font-bold text-white">$1,650.00</div>
                    </div>
                    <Button className="bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/20">
                        <DollarSign className="w-4 h-4 mr-2" />
                        Process All Payments
                    </Button>
                </div>
            </div>

            <Card className="glass-card border-white/10">
                <CardHeader>
                    <CardTitle className="text-white">Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {payouts.map((pay, i) => (
                            <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                                <div className="flex items-center gap-4 mb-4 sm:mb-0">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${pay.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : pay.status === 'Ready' ? 'bg-blue-500/10 text-blue-400' : 'bg-orange-500/10 text-orange-400'}`}>
                                        {pay.status === 'Paid' ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <div className="text-white font-medium">{pay.affiliate}</div>
                                        <div className="text-xs text-slate-500">{pay.id} • {pay.method}</div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-white mb-0.5">{pay.amount}</div>
                                        <div className="text-xs text-slate-500">{pay.date}</div>
                                    </div>
                                    <Badge variant="outline" className={`w-20 justify-center
                            ${pay.status === 'Paid' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' :
                                            pay.status === 'Ready' ? 'border-blue-500/30 text-blue-400 bg-blue-500/10' :
                                                'border-orange-500/30 text-orange-400 bg-orange-500/10'}
                         `}>
                                        {pay.status}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
