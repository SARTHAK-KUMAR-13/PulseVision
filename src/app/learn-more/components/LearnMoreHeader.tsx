import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function LearnMoreHeader() {
    return (
        <>
        {/* App-level glass header — identical to Home/Scan pages */}
        <header
            className="glass-header"
            style={{
            position: 'sticky',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: '0.625rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            }}
        >
            {/* Logo */}
            <div className="flex items-center gap-2">
            <AppLogo size={32} />
            <span
                style={{
                fontWeight: 700,
                fontSize: 'clamp(0.9rem, 2.5vw, 1.125rem)',
                color: 'var(--sage-600)',
                letterSpacing: '-0.01em',
                }}
            >
                PulseVision
            </span>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
            {/* Today's Tip chip */}
            <div
                style={{
                background: 'rgba(107, 158, 120, 0.15)',
                border: '1px solid rgba(107, 158, 120, 0.35)',
                borderRadius: '2rem',
                padding: '0.35rem 0.875rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--sage-600)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                cursor: 'pointer',
                }}
            >
                <span>🌿</span>
                <span>Today&apos;s Tip</span>
            </div>

            {/* Profile avatar */}
            <Link href="/sign-up-login-screen">
                <div
                style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #8DC49A 0%, #6B9E78 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    border: '2px solid rgba(255,252,245,0.8)',
                    boxShadow: '0 2px 8px rgba(107,158,120,0.3)',
                    overflow: 'hidden',
                }}
                title="Profile"
                >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                </svg>
                </div>
            </Link>
            </div>
        </header>

        {/* Page sub-header — back button + title + subtitle */}
        <div
            style={{
            padding: 'clamp(1rem, 2.5vh, 1.5rem) clamp(1rem, 4vw, 2.5rem) clamp(0.5rem, 1.5vh, 1rem)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.875rem',
            }}
        >
            {/* Back button */}
            <Link href="/" style={{ textDecoration: 'none', flexShrink: 0, marginTop: '0.25rem' }}>
            <button
                style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'rgba(255, 252, 245, 0.72)',
                border: '1px solid rgba(107, 158, 120, 0.3)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--sage-600)',
                boxShadow: '0 2px 8px rgba(44, 62, 45, 0.12)',
                transition: 'all 0.2s ease',
                }}
                aria-label="Go back to home"
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
                </svg>
            </button>
            </Link>

            {/* Title + subtitle */}
            <div>
            <h1
                style={{
                fontWeight: 800,
                fontSize: 'clamp(1.375rem, 4vw, 2rem)',
                color: 'rgba(255, 252, 245, 0.97)',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 16px rgba(44, 35, 20, 0.4)',
                lineHeight: 1.15,
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                }}
            >
                Learn More <span style={{ fontSize: '0.75em' }}>🌿</span>
            </h1>
            <p
                style={{
                fontSize: 'clamp(0.8rem, 1.8vw, 0.9375rem)',
                color: 'rgba(255, 252, 245, 0.82)',
                fontWeight: 500,
                marginTop: '0.2rem',
                textShadow: '0 1px 8px rgba(44, 35, 20, 0.35)',
                }}
            >
                Discover the story behind PulseVision
            </p>
            </div>
        </div>
        </>
    );
}
