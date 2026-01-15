"use client";

import { AppBridgeWrapper } from "@/components/providers/AppBridgeProvider";

export default function MerchantLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <AppBridgeWrapper>{children}</AppBridgeWrapper>;
}
