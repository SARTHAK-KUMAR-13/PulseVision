'use client';
import React from 'react';
import Link from 'next/link';

interface BottomNavProps {
    activePage: 'home' | 'history' | 'tips' | 'profile';
}

const navItems = [
    {
        key: 'nav-home',
        id: 'home' as const,
        label: 'Home',
        href: '/',
        icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        ),
    },
    {
        key: 'nav-history',
        id: 'history' as const,
        label: 'History',
        href: '/',
        icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
        ),
    },
    {
        key: 'nav-tips',
        id: 'tips' as const,
        label: 'Tips',
        href: '/health-tips',
        icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a7 7 0 0 1 7 7c0 3.5-2.5 6-4 7.5V18a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-1.5C7.5 15 5 12.5 5 9a7 7 0 0 1 7-7z" />
            <line x1="9" y1="21" x2="15" y2="21" />
            <line x1="9" y1="23" x2="15" y2="23" />
        </svg>
        ),
    },
    {
        key: 'nav-profile',
        id: 'profile' as const,
        label: 'Profile',
        href: '/sign-up-login-screen',
        icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </svg>
        ),
    },
    ];

export default function BottomNav({ activePage }: BottomNavProps) {
    return (
        <nav
        className="glass-nav"
        style={{
            position: 'absolute',
            bottom: 'var(--nav-bottom)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 50,
            borderRadius: '2rem',
            padding: '0.5rem 0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            width: 'var(--nav-width)',
            justifyContent: 'space-around',
        }}
        >
        {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
            <Link
                key={item.key}
                href={item.href}
                style={{ textDecoration: 'none', flex: 1 }}
            >
                <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.2rem',
                    padding: '0.5rem 0.25rem',
                    borderRadius: '1.25rem',
                    background: isActive ? 'rgba(107, 158, 120, 0.15)' : 'transparent',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                }}
                >
                <div
                    style={{
                    color: isActive ? 'var(--sage-500)' : 'var(--muted-foreground)',
                    stroke: 'currentColor',
                    transition: 'color 0.2s ease',
                    }}
                >
                    {item.icon}
                </div>
                <span
                    style={{
                    fontSize: '0.625rem',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--sage-500)' : 'var(--muted-foreground)',
                    letterSpacing: '0.02em',
                    }}
                >
                    {item.label}
                </span>
                </div>
            </Link>
            );
        })}
        </nav>
    );
}
