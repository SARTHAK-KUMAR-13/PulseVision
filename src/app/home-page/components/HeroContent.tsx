'use client';
import React from 'react';
import Link from 'next/link';

export default function HeroContent() {
    return (
        <div
        style={{
            position: 'absolute',
            top: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            textAlign: 'center',
            width: '100%',
            maxWidth: '520px',
            padding: '0 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'clamp(0.6rem, 1.5vh, 1rem)',
        }}
        >
        {/* App name */}
        <div
            className="fade-in-up stagger-1"
            style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.25rem',
            }}
        >
            <h1
            className="text-hero-xl"
            style={{
                color: '#2C3E2D',
                textShadow: '0 2px 20px rgba(255,252,245,0.9), 0 0 40px rgba(255,252,245,0.7)',
                letterSpacing: '-0.02em',
            }}
            >
            PulseVision
            </h1>
            <div
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255,252,245,0.72)',
                backdropFilter: 'blur(8px)',
                borderRadius: '2rem',
                padding: '0.3rem 0.875rem',
                border: '1px solid rgba(107, 158, 120, 0.3)',
            }}
            >
            <span style={{ fontSize: '0.75rem' }}>🌿</span>
            <span
                style={{
                fontSize: 'clamp(0.7rem, 1.6vw, 0.875rem)',
                fontWeight: 600,
                color: 'var(--sage-500)',
                letterSpacing: '0.04em',
                }}
            >
                AI Health Monitor
            </span>
            <span style={{ fontSize: '0.75rem' }}>🌿</span>
            </div>
        </div>

        {/* Tagline */}
        <p
            className="fade-in-up stagger-2 text-hero-sub"
            style={{
            color: '#3D4A3E',
            textShadow: '0 1px 12px rgba(255,252,245,0.95)',
            maxWidth: '300px',
            fontWeight: 500,
            }}
        >
            A gentle way to monitor your heart, mind and body.
        </p>

        {/* CTA buttons */}
        <div
            className="fade-in-up stagger-3"
            style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
            marginTop: '0.25rem',
            }}
        >
            <Link href="/scan-page">
            <button className="btn-coral" style={{ minWidth: '200px', fontSize: 'clamp(0.9rem, 2vw, 1.0625rem)' }}>
                <span className="heart-beat" style={{ display: 'inline-block' }}>❤️</span>
                Measure Health
            </button>
            </Link>

            <Link href="/learn-more">
            <button className="btn-secondary" style={{ minWidth: '160px', fontSize: 'clamp(0.8rem, 1.8vw, 0.9375rem)' }}>
                <span>🌿</span>
                Learn More
            </button>
            </Link>
        </div>
        </div>
    );
}
