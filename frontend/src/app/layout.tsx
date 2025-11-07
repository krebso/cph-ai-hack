'use client';

import { ConfigProvider } from 'antd';
import { ReactNode } from 'react';
import './globals.css';

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
    return (
        <html lang="en">
            <body>
                <ConfigProvider
                    theme={{
                        token: {
                            colorPrimary: '#1890ff',
                        },
                    }}
                >
                    {children}
                </ConfigProvider>
            </body>
        </html>
    );
}

