import React from 'react';

const trustItems = [
    {
        key: 'trust-accuracy',
        icon: '⭐',
        iconBg: 'rgba(232, 185, 90, 0.18)',
        title: 'Medical Grade Accuracy',
        desc: 'Clinically inspired algorithms for reliable insights.',
    },
    {
        key: 'trust-private',
        icon: '🔒',
        iconBg: 'rgba(137, 196, 212, 0.18)',
        title: 'Secure & Private',
        desc: 'Your data is encrypted and always protected.',
    },
    {
        key: 'trust-experts',
        icon: '🧑‍⚕️',
        iconBg: 'rgba(155, 125, 200, 0.15)',
        title: 'Trusted by Experts',
        desc: 'Built with best practices in health technology.',
    },
];

export default function TrustSection() {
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
                <span>🛡️</span> Medical Grade, You Can Trust.
            </p>

            {/* Trust cards */}
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'clamp(0.35rem, 0.9vh, 0.625rem)',
                }}
            >
                {trustItems.map((item) => (
                    <div
                        key={item.key}
                        style={{
                            background: 'rgba(255, 252, 245, 0.55)',
                            border: '1px solid rgba(107, 158, 120, 0.18)',
                            borderRadius: '1rem',
                            padding: 'clamp(0.5rem, 1.2vh, 0.75rem) clamp(0.625rem, 1.5vw, 0.875rem)',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.75rem',
                        }}
                    >
                        {/* Icon badge */}
                        <div
                            style={{
                                width: 36,
                                height: 36,
                                borderRadius: '0.625rem',
                                background: item.iconBg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.125rem',
                                flexShrink: 0,
                            }}
                        >
                            {item.icon}
                        </div>

                        {/* Text */}
                        <div style={{ minWidth: 0 }}>
                            <p
                                style={{
                                    fontSize: 'clamp(0.75rem, 1.4vw, 0.875rem)',
                                    fontWeight: 700,
                                    color: 'var(--foreground)',
                                    lineHeight: 1.3,
                                    marginBottom: '0.2rem',
                                }}
                            >
                                {item.title}
                            </p>
                            <p
                                style={{
                                    fontSize: 'clamp(0.6875rem, 1.2vw, 0.8125rem)',
                                    fontWeight: 500,
                                    color: 'var(--muted-foreground)',
                                    lineHeight: 1.5,
                                }}
                            >
                                {item.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
