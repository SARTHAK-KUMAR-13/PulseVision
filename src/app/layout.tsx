import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/tailwind.css';
import { Toaster } from 'sonner';

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-plus-jakarta-sans',
    display: 'swap',
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
};

export const metadata: Metadata = {
    title: 'PulseVision — AI Health Monitor',
    description: 'PulseVision uses your camera to measure heart rate, blood pressure, and vitals — a calm AI health companion for daily wellness check-ins.',
    icons: {
        icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    },
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={plusJakartaSans.variable} style={{ height: '100%', overflow: 'hidden' }}>
        <body className={plusJakartaSans.className} style={{ height: '100%', overflow: 'hidden', margin: 0, padding: 0 }}>
            {children}
            <Toaster
            position="bottom-center"
            toastOptions={{
                style: {
                background: 'rgba(255, 252, 245, 0.92)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(107, 158, 120, 0.3)',
                borderRadius: '1rem',
                color: '#2C3E2D',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                fontWeight: '500',
                },
            }}
            />

            <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fpulsevisio4657back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.19" />
            <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></body>
        </html>
    );
}