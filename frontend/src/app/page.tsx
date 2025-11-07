'use client';

import { useState, useEffect } from 'react';
import { Layout, Card, Typography, Button, Space, Spin, Alert } from 'antd';
import { ApiOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;

export default function Home() {
    const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'error'>('checking');
    const [apiData, setApiData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        checkApiConnection();
    }, []);

    const checkApiConnection = async () => {
        try {
            setApiStatus('checking');
            setError(null);

            // Try to fetch from a common endpoint (adjust based on your API)
            // This is a generic health check - you may need to adjust the endpoint
            const response = await fetch('http://localhost:4020/hello', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const data = await response.json();
                setApiData(data);
                setApiStatus('connected');
            } else {
                throw new Error(`API returned status ${response.status}`);
            }
        } catch (err) {
            setApiStatus('error');
            setError(err instanceof Error ? err.message : 'Failed to connect to API');
        }
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{
                background: '#001529',
                padding: '0 24px',
                display: 'flex',
                alignItems: 'center'
            }}>
                <Title level={3} style={{ color: '#fff', margin: 0 }}>
                    Frontend App
                </Title>
            </Header>
            <Content style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <Card>
                        <Title level={2}>Welcome to Next.js + TypeScript + Ant Design</Title>
                        <Paragraph>
                            This is a basic setup with API connection to <code>localhost:4020</code>
                        </Paragraph>
                    </Card>

                    <Card
                        title={
                            <Space>
                                <ApiOutlined />
                                <span>API Connection Status</span>
                            </Space>
                        }
                        extra={
                            <Button onClick={checkApiConnection} loading={apiStatus === 'checking'}>
                                Refresh
                            </Button>
                        }
                    >
                        <Space direction="vertical" style={{ width: '100%' }} size="middle">
                            {apiStatus === 'checking' && (
                                <Spin tip="Checking API connection..." />
                            )}

                            {apiStatus === 'connected' && (
                                <Alert
                                    message="API Connected"
                                    description="Successfully connected to the API server."
                                    type="success"
                                    icon={<CheckCircleOutlined />}
                                    showIcon
                                />
                            )}

                            {apiStatus === 'error' && (
                                <Alert
                                    message="API Connection Failed"
                                    description={error || 'Could not connect to the API server. Make sure it is running on localhost:4020'}
                                    type="error"
                                    icon={<CloseCircleOutlined />}
                                    showIcon
                                />
                            )}

                            {apiData && (
                                <Card size="small" title="API Response">
                                    <pre style={{ background: '#f5f5f5', padding: '12px', borderRadius: '4px', overflow: 'auto' }}>
                                        {JSON.stringify(apiData, null, 2)}
                                    </pre>
                                </Card>
                            )}
                        </Space>
                    </Card>

                    <Card title="Getting Started">
                        <Space direction="vertical">
                            <Paragraph>
                                <strong>1. Generate API Types:</strong>
                            </Paragraph>
                            <Paragraph code>npm run generate:types</Paragraph>

                            <Paragraph>
                                <strong>2. Start Development Server:</strong>
                            </Paragraph>
                            <Paragraph code>npm run dev</Paragraph>

                            <Paragraph>
                                <strong>3. Make sure your API is running on localhost:4020</strong>
                            </Paragraph>
                        </Space>
                    </Card>
                </Space>
            </Content>
        </Layout>
    );
}

