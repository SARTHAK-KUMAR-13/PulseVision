'use client';
import React from 'react';

// Backend integration point: replace mock data with API call to GET /api/scans/latest
const lastScan = {
    date: 'Today, 8:24 AM',
    heartRate: 72,
    bloodPressure: '118/76',
    status: 'Normal',
    confidence: 92,
};

export default function LastScanCard() {
    return (
        <div
        className="glass-card fade-in-up stagger-4"
        style={{
            position: 'absolute',
            bottom: 'var(--lsc-bottom)',
            right: 'var(--lsc-right)',
            zIndex: 30,
            width: 'var(--lsc-width)',
            padding: 'var(--lsc-padding)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
        }}
        >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span
            style={{
                fontSize: '0.6875rem',
                fontWeight: 600,
                color: 'var(--muted-foreground)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
            }}
            >
            Last Scan
            </span>
            <span
            style={{
                background: 'rgba(107, 158, 120, 0.15)',
                color: 'var(--sage-500)',
                borderRadius: '2rem',
                padding: '0.15rem 0.5rem',
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
            }}
            >
            {lastScan?.status}
            </span>
        </div>
        {/* Date */}
        <p style={{ fontSize: '0.6875rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
            {lastScan?.date}
        </p>
        {/* Metrics */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
            {/* Heart rate */}
            <div
            style={{
                flex: 1,
                background: 'rgba(232, 115, 90, 0.08)',
                borderRadius: '0.75rem',
                padding: '0.5rem 0.4rem',
                textAlign: 'center',
            }}
            >
            <div style={{ fontSize: '0.625rem', marginBottom: '0.15rem' }}>❤️</div>
            <div
                style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                fontWeight: 700,
                color: '#D45E45',
                fontVariantNumeric: 'tabular-nums',
                lineHeight: 1,
                }}
            >
                {lastScan?.heartRate}
            </div>
            <div style={{ fontSize: '0.5625rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>BPM</div>
            </div>

            {/* Blood pressure */}
            <div
            style={{
                flex: 1,
                background: 'rgba(137, 196, 212, 0.12)',
                borderRadius: '0.75rem',
                padding: '0.5rem 0.4rem',
                textAlign: 'center',
            }}
            >
            <div style={{ fontSize: '0.625rem', marginBottom: '0.15rem' }}>💧</div>
            <div
                style={{
                fontSize: 'clamp(0.75rem, 1.8vw, 0.9375rem)',
                fontWeight: 700,
                color: 'var(--sky-400)',
                fontVariantNumeric: 'tabular-nums',
                lineHeight: 1,
                }}
            >
                {lastScan?.bloodPressure}
            </div>
            <div style={{ fontSize: '0.5625rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>mmHg</div>
            </div>
        </div>
        {/* Confidence bar */}
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
            <span style={{ fontSize: '0.5625rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>AI Confidence</span>
            <span style={{ fontSize: '0.5625rem', fontWeight: 700, color: 'var(--sage-500)' }}>{lastScan?.confidence}%</span>
            </div>
            <div
            style={{
                height: '4px',
                background: 'rgba(107, 158, 120, 0.15)',
                borderRadius: '2px',
                overflow: 'hidden',
            }}
            >
            <div
                style={{
                height: '100%',
                width: `${lastScan?.confidence}%`,
                background: 'linear-gradient(90deg, #6B9E78, #4A7A5C)',
                borderRadius: '2px',
                }}
            />
            </div>
        </div>
        </div>
    );
}
