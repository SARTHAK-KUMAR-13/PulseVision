import React from 'react';

export default function WhyTipsMatter() {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(0.5rem, 1.2vh, 0.75rem)',
                minWidth: 0,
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
                    flexShrink: 0,
                }}
            >
                <span>🌿</span> Why These Tips Matter
            </p>

            {/* Card */}
            <div
                style={{
                    background: 'rgba(255, 252, 245, 0.55)',
                    border: '1px solid rgba(107, 158, 120, 0.2)',
                    borderRadius: '1.25rem',
                    padding: 'clamp(0.875rem, 2vh, 1.25rem) clamp(0.875rem, 2vw, 1.125rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'clamp(0.5rem, 1.2vh, 0.75rem)',
                }}
            >
                {/* Shield icon badge */}
                <div
                    style={{
                        width: 48,
                        height: 48,
                        borderRadius: '0.875rem',
                        background: 'rgba(107, 158, 120, 0.14)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem',
                    }}
                >
                    🛡️
                </div>

                {/* Headline */}
                <p
                    style={{
                        fontSize: 'clamp(0.875rem, 1.8vw, 1.0625rem)',
                        fontWeight: 800,
                        color: 'var(--foreground)',
                        lineHeight: 1.35,
                        letterSpacing: '-0.01em',
                    }}
                >
                    Healthy habits today lead<br />
                    to a stronger heart tomorrow.
                </p>

                {/* Supporting text */}
                <p
                    style={{
                        fontSize: 'clamp(0.75rem, 1.4vw, 0.875rem)',
                        fontWeight: 500,
                        color: 'var(--muted-foreground)',
                        lineHeight: 1.6,
                    }}
                >
                    Consistency is the key to a<br />
                    long, healthy life.
                </p>
            </div>
        </div>
    );
}
