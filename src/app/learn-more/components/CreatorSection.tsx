import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function CreatorSection() {
    return (
        <div
        style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
        }}
        >
        {/* Section label */}
        <p
            style={{
            fontSize: '0.6875rem',
            fontWeight: 700,
            color: 'var(--sage-500)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            }}
        >
            <span>💚</span> Built with care by
        </p>

        {/* Creator card */}
        <div
            style={{
            background: 'rgba(255, 252, 245, 0.55)',
            border: '1px solid rgba(107, 158, 120, 0.2)',
            borderRadius: '1.25rem',
            padding: '1rem 1.125rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.875rem',
            }}
        >
            {/* Profile row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            {/* Avatar */}
            <div
                style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                overflow: 'hidden',
                flexShrink: 0,
                background: 'linear-gradient(135deg, rgba(141, 196, 154, 0.4) 0%, rgba(168, 216, 232, 0.35) 100%)',
                border: '2px solid rgba(255, 252, 245, 0.8)',
                boxShadow: '0 4px 12px rgba(44, 62, 45, 0.14)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                }}
            >
                <AppImage
                src="/assets/images/rabbit-1782803210401.png"
                alt="Sarthak Kumar"
                width={60}
                height={60}
                style={{ width: '88%', height: 'auto', objectFit: 'contain' }}
                unoptimized={false}
                />
            </div>

            {/* Name + role */}
            <div>
                <p
                style={{
                    fontWeight: 800,
                    fontSize: 'clamp(0.9375rem, 2vw, 1.125rem)',
                    color: 'var(--foreground)',
                    letterSpacing: '-0.01em',
                    lineHeight: 1.2,
                }}
                >
                Sarthak Kumar
                </p>
                <p
                style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--sage-500)',
                    marginTop: '0.2rem',
                }}
                >
                Builder &amp; Creator
                </p>
            </div>
            </div>

            {/* Description */}
            <p
            style={{
                fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)',
                color: 'var(--muted-foreground)',
                fontWeight: 500,
                lineHeight: 1.65,
            }}
            >
            Passionate about using AI to make health monitoring simple, accessible and stress-free for everyone.
            </p>

            {/* Quote pill */}
            <div
            style={{
                background: 'rgba(107, 158, 120, 0.1)',
                border: '1px solid rgba(107, 158, 120, 0.25)',
                borderRadius: '0.875rem',
                padding: '0.625rem 0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
            }}
            >
            <span style={{ fontSize: '0.8125rem' }}>🌿</span>
            <p
                style={{
                fontSize: 'clamp(0.6875rem, 1.4vw, 0.8125rem)',
                fontWeight: 600,
                color: 'var(--sage-600)',
                fontStyle: 'italic',
                lineHeight: 1.4,
                }}
            >
                &ldquo;Technology should heal, not overwhelm.&rdquo;
            </p>
            </div>
        </div>
        </div>
    );
}
