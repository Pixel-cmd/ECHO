"use client";

import { useEffect, useState } from "react";
import { Page, Layout, Card, Text, BlockStack } from "@shopify/polaris";
import { useAppBridge } from "@shopify/app-bridge-react";

export default function DashboardPage() {
    const app = useAppBridge();
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            if (!app) return;
            try {
                const token = await (app as any).id.getSessionToken();
                const res = await fetch("/api/merchant/dashboard", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    setStats(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [app]);

    if (loading) {
        return <Page title="Dashboard">Loading...</Page>;
    }

    if (!stats) {
        return <Page title="Dashboard">Error loading data.</Page>;
    }

    return (
        <Page title="Dashboard">
            <Layout>
                <Layout.Section>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card>
                            <BlockStack gap="200">
                                <Text as="h2" variant="headingSm">Total Affiliates</Text>
                                <Text as="p" variant="headingLg">{stats.totalAffiliates}</Text>
                            </BlockStack>
                        </Card>

                        <Card>
                            <BlockStack gap="200">
                                <Text as="h2" variant="headingSm">Total Sales</Text>
                                <Text as="p" variant="headingLg">${Number(stats.totalSales).toFixed(2)}</Text>
                            </BlockStack>
                        </Card>

                        <Card>
                            <BlockStack gap="200">
                                <Text as="h2" variant="headingSm">Commissions</Text>
                                <Text as="p" variant="headingLg">${Number(stats.totalCommissions).toFixed(2)}</Text>
                            </BlockStack>
                        </Card>
                    </div>
                </Layout.Section>

                <Layout.Section>
                    <Card>
                        <BlockStack gap="400">
                            <Text as="h2" variant="headingMd">Recent Activity</Text>
                            <p>No recent activity.</p>
                        </BlockStack>
                    </Card>
                </Layout.Section>
            </Layout>
        </Page>
    );
}
