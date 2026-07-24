import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function ScanHeader() {
    return (
        <header
        className="glass-header"
        style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: '0.625rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
        }}
        >
        {/* Back button */}
        <Link href="/" style={{ textDecoration: 'none' }}>
            <button
            style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'rgba(107, 158, 120, 0.12)',
                border: '1px solid rgba(107, 158, 120, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                color: 'var(--sage-600)',
            }}
            aria-label="Go back to home"
            >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
            </svg>
            </button>
        </Link>

        {/* Title */}
        <div style={{ flex: 1, textAlign: 'center' }}>
            <h2
            style={{
                fontWeight: 700,
                fontSize: 'clamp(0.9rem, 2.5vw, 1.125rem)',
                color: 'var(--foreground)',
                letterSpacing: '-0.01em',
            }}
            >
            Let&apos;s take a quick scan
            </h2>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
            Follow the guide for best results 🌿
            </p>
        </div>

        {/* Logo right */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
            <AppLogo size={32} />
        </div>
        </header>
    );
}