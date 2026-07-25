import React from 'react';

const missionItems = [
    {
        key: 'mission-empower',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B9E78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
            </svg>
        ),
        iconBg: 'rgba(107, 158, 120, 0.15)',
        title: 'Empower People',
        desc: 'Help everyone take charge of their health.',
    },
    {
        key: 'mission-wellness',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#89C4D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
        iconBg: 'rgba(137, 196, 212, 0.18)',
        title: 'Improve Daily Wellness',
        desc: 'Small insights today, healthier tomorrow.',
    },
    {
        key: 'mission-accessible',
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9B7DC8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
        iconBg: 'rgba(155, 125, 200, 0.15)',
        title: 'Accessible for All',
        desc: 'Simple, inclusive, and built for everyone.',
    },
];

export default function MissionSection() {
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
            <span>🌿</span> Our Mission
        </p>

        {/* Mission card */}
        <div
            style={{
            background: 'rgba(255, 252, 245, 0.55)',
            border: '1px solid rgba(107, 158, 120, 0.2)',
            borderRadius: '1.25rem',
            padding: '1rem 1.125rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            }}
        >
            {/* Mission statement */}
            <p
            style={{
                fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)',
                color: 'var(--muted-foreground)',
                fontWeight: 500,
                lineHeight: 1.65,
            }}
            >
            To bring reliable, medical-grade health insights to everyone through the power of AI.
            </p>

            {/* Mission items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {missionItems.map((item) => (
                <div
                key={item.key}
                style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                }}
                >
                {/* Icon badge */}
                <div
                    style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: item.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    }}
                >
                    {item.icon}
                </div>

                {/* Text */}
                <div style={{ paddingTop: '0.1rem' }}>
                    <p
                    style={{
                        fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)',
                        fontWeight: 700,
                        color: 'var(--foreground)',
                        lineHeight: 1.3,
                    }}
                    >
                    {item.title}
                    </p>
                    <p
                    style={{
                        fontSize: 'clamp(0.6875rem, 1.3vw, 0.8125rem)',
                        fontWeight: 500,
                        color: 'var(--muted-foreground)',
                        marginTop: '0.15rem',
                        lineHeight: 1.45,
                    }}
                    >
                    {item.desc}
                    </p>
                </div>
                </div>
            ))}
            </div>
        </div>
        </div>
    );
}
