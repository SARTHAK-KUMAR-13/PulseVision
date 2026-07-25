import React from 'react';

const features = [
    {
        key: 'feature-private',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6B9E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        iconBg: 'rgba(137, 196, 212, 0.18)',
        title: 'Private & Secure',
        desc: 'Your data stays yours.',
    },
    {
        key: 'feature-insights',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        ),
        iconBg: 'rgba(255, 215, 100, 0.2)',
        title: 'Accurate Insights',
        desc: 'AI powered health insights.',
    },
    {
        key: 'feature-calm',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4A7A5C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
        ),
        iconBg: 'rgba(107, 158, 120, 0.15)',
        title: 'Calm Experience',
        desc: 'Designed for peace of mind.',
    },
    {
        key: 'feature-caring',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C0607A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
        ),
        iconBg: 'rgba(232, 115, 90, 0.14)',
        title: 'Caring Design',
        desc: 'Because your health matters.',
    },
];

export default function FeatureCards() {
    return (
        <div className="lm-feature-grid" style={{ marginTop: '0.75rem' }}>
            {features.map((f) => (
                <div
                    key={f.key}
                    style={{
                        background: 'rgba(255, 252, 245, 0.65)',
                        border: '1px solid rgba(107, 158, 120, 0.2)',
                        borderRadius: '1rem',
                        padding: '0.75rem 0.625rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.4rem',
                        textAlign: 'center',
                    }}
                >
                    <div
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: '0.75rem',
                            background: f.iconBg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}
                    >
                        {f.icon}
                    </div>
                    <p
                        style={{
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            color: 'var(--foreground)',
                            lineHeight: 1.3,
                        }}
                    >
                        {f.title}
                    </p>
                    <p
                        style={{
                            fontSize: '0.625rem',
                            fontWeight: 500,
                            color: 'var(--muted-foreground)',
                            lineHeight: 1.45,
                        }}
                    >
                        {f.desc}
                    </p>
                </div>
            ))}
        </div>
    );
}
