'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
export default function HomeHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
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
            {/* Today's Tip chip — text hidden below 380px, emoji always visible */}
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
                transition: 'all 0.2s ease',
            }}
            >
            <span>🌿</span>
            <span className="hidden min-[380px]:inline">Today&apos;s Tip</span>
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
    );
}