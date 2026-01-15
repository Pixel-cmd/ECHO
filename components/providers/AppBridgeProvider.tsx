"use client";

import { AppProvider } from "@shopify/polaris";
import "@shopify/polaris/build/esm/styles.css";
// import translations from "@shopify/polaris/locales/en.json";

export function AppBridgeWrapper({ children }: { children: React.ReactNode }) {
    // App Bridge v4 automatically initializes. We don't need a Provider for it.
    // We just use Polaris AppProvider.

    return (
        <AppProvider i18n={{}}>
            {children}
        </AppProvider>
    );
}
