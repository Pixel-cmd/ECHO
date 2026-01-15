"use client";

import { useEffect, useState } from "react";
import { Page, Layout, Card, IndexTable, useIndexResourceState, Text, Badge } from "@shopify/polaris";
import { useAppBridge } from "@shopify/app-bridge-react";

export default function AffiliatesPage() {
    const app = useAppBridge();
    const [affiliates, setAffiliates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            if (!app) return;
            try {
                const token = await (app as any).id.getSessionToken();
                const res = await fetch("/api/merchant/affiliates", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    setAffiliates(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [app]);

    const resourceName = {
        singular: 'affiliate',
        plural: 'affiliates',
    };

    const { selectedResources, allResourcesSelected, handleSelectionChange } =
        useIndexResourceState(affiliates);

    const rowMarkup = affiliates.map(
        ({ id, firstName, lastName, email, referralCode, commissionRate, status, totalSales }, index) => (
            <IndexTable.Row
                id={id}
                key={id}
                selected={selectedResources.includes(id)}
                position={index}
            >
                <IndexTable.Cell>
                    <Text variant="bodyMd" fontWeight="bold" as="span">
                        {firstName} {lastName}
                    </Text>
                </IndexTable.Cell>
                <IndexTable.Cell>{email}</IndexTable.Cell>
                <IndexTable.Cell>{referralCode}</IndexTable.Cell>
                <IndexTable.Cell>{(Number(commissionRate) * 100).toFixed(0)}%</IndexTable.Cell>
                <IndexTable.Cell>${Number(totalSales).toFixed(2)}</IndexTable.Cell>
                <IndexTable.Cell>
                    <Badge tone={status === 'active' ? 'success' : 'attention'}>{status}</Badge>
                </IndexTable.Cell>
            </IndexTable.Row>
        ),
    );

    return (
        <Page title="Affiliates" primaryAction={{ content: 'Invite affiliate', onAction: () => console.log('Invite') }}>
            <Layout>
                <Layout.Section>
                    <Card>
                        <IndexTable
                            resourceName={resourceName}
                            itemCount={affiliates.length}
                            selectedItemsCount={
                                allResourcesSelected ? 'All' : selectedResources.length
                            }
                            onSelectionChange={handleSelectionChange}
                            headings={[
                                { title: 'Name' },
                                { title: 'Email' },
                                { title: 'Code' },
                                { title: 'Commission' },
                                { title: 'Sales' },
                                { title: 'Status' },
                            ]}
                        >
                            {rowMarkup}
                        </IndexTable>
                    </Card>
                </Layout.Section>
            </Layout>
        </Page>
    );
}
