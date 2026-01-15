"use client";

import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQPage() {
    const faqs = [
        {
            q: "How does the affiliate tracking work?",
            a: "We use a combination of local storage, cookies, and coupon codes. When a customer clicks an affiliate link, we store a unique identifier. Alternatively, if they use a specific discount code assigned to an affiliate, we attribute the sale regardless of the link."
        },
        {
            q: "When do I have to pay my affiliates?",
            a: "That's up to you! Most merchants pay monthly. You can review commission stats in your dashboard and trigger payouts via PayPal Mass Pay or issue store credit gift cards with one click."
        },
        {
            q: "What happens if a customer returns an order?",
            a: "Echo automatically syncs with Shopify returns. If an order is refunded, the specific commission is automatically cancelled or deducted from the affiliate's balance."
        },
        {
            q: "Is there a limit to how many affiliates I can have?",
            a: "On the Starter plan, you are limited to 50 active affiliates. The Growth plan offers unlimited affiliates."
        },
        {
            q: "Does this work with Headless Shopify stores?",
            a: "Yes! Since we track via backend webhooks and API calls, Echo is compatible with Hydrogen and other headless setups, provided you install our tracking script."
        }
    ];

    return (
        <div className="min-h-screen font-sans bg-background selection:bg-purple-500/30">
            <Navbar />

            <div className="py-32 max-w-3xl mx-auto px-4 relative">
                <div className="absolute top-0 right-[-20%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Frequently Asked Questions</h1>
                    <p className="text-xl text-slate-400">
                        Everything you need to know about key features and billing.
                    </p>
                </div>

                <div className="glass rounded-2xl p-8 border border-white/5 shadow-2xl">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, i) => (
                            <AccordionItem key={i} value={`item-${i}`} className="border-b border-white/5 last:border-0">
                                <AccordionTrigger className="text-lg font-medium text-left text-slate-200 hover:text-white transition-colors">{faq.q}</AccordionTrigger>
                                <AccordionContent className="text-slate-400 text-base leading-relaxed">
                                    {faq.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>

            <Footer />
        </div>
    );
}
