import React from 'react';

export default function QuoteBanner() {
    return (
        <div
            style={{
                background: 'rgba(107, 158, 120, 0.1)',
                border: '1px solid rgba(107, 158, 120, 0.22)',
                borderRadius: '1rem',
                padding: 'clamp(0.625rem, 1.5vh, 0.875rem) clamp(1rem, 2vw, 1.5rem)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
                flexShrink: 0,
                marginTop: 'clamp(0.35rem, 0.9vh, 0.625rem)',
            }}
        >
            <span style={{ fontSize: '0.9rem' }}>🌿</span>
            <p
                style={{
                    fontSize: 'clamp(0.75rem, 1.5vw, 0.9375rem)',
                    fontWeight: 600,
                    color: 'var(--sage-600)',
                    fontStyle: 'italic',
                    lineHeight: 1.4,
                    textAlign: 'center',
                }}
            >
                &ldquo;Small steps every day lead to big changes.&rdquo;
            </p>
        </div>
    );
}
