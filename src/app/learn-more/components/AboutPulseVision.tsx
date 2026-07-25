import React from 'react';
import AppImage from '@/components/ui/AppImage';
import FeatureCards from './FeatureCards';

export default function AboutPulseVision() {
    return (
        <div className="lm-about-grid">
        {/* Left — character illustration */}
        <div className="lm-about-image">
            <div
            style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: '50%',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, rgba(141, 196, 154, 0.35) 0%, rgba(168, 216, 232, 0.3) 100%)',
                border: '3px solid rgba(255, 252, 245, 0.7)',
                boxShadow: '0 8px 32px rgba(44, 62, 45, 0.18), inset 0 2px 8px rgba(255,252,245,0.4)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
            }}
            >
            <AppImage
                src="/assets/images/rabbit-1782803210401.png"
                alt="PulseVision companion character — a friendly white rabbit"
                width={210}
                height={210}
                style={{ width: '92%', height: 'auto', objectFit: 'contain' }}
                unoptimized={false}
            />
            </div>
        </div>

        {/* Right — content */}
        <div style={{ flex: 1, minWidth: 0 }}>
            {/* Section label */}
            <p
            style={{
                fontSize: '0.6875rem',
                fontWeight: 700,
                color: 'var(--sage-500)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.625rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
            }}
            >
            <span>🌿</span> About PulseVision
            </p>

            {/* Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <p
                style={{
                fontSize: 'clamp(0.8125rem, 1.6vw, 0.9375rem)',
                color: 'var(--foreground)',
                fontWeight: 500,
                lineHeight: 1.6,
                }}
            >
                PulseVision is your AI-powered health companion that helps you monitor your heart, mind, and body with just your camera.
            </p>
            <p
                style={{
                fontSize: 'clamp(0.75rem, 1.4vw, 0.875rem)',
                color: 'var(--muted-foreground)',
                fontWeight: 500,
                lineHeight: 1.6,
                }}
            >
                We use advanced AI to deliver quick, accurate, and meaningful insights in a calm and beautiful way.
            </p>
            <p
                style={{
                fontSize: 'clamp(0.75rem, 1.4vw, 0.875rem)',
                color: 'var(--muted-foreground)',
                fontWeight: 500,
                lineHeight: 1.6,
                }}
            >
                Because good health starts with awareness.
            </p>
            </div>

            {/* Feature cards */}
            <FeatureCards />
        </div>
        </div>
    );
}
