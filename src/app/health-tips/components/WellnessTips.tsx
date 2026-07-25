import React from 'react';

const tips = [
    {
        key: 'tip-heart',
        icon: '❤️',
        title: 'Check your heart regularly',
        description: 'Monitoring your heart rate daily helps detect changes early and keeps your heart healthy.',
        iconBg: 'rgba(232, 115, 90, 0.13)',
    },
    {
        key: 'tip-hydrate',
        icon: '💧',
        title: 'Stay hydrated',
        description: 'Drink enough water throughout the day to support your heart and body.',
        iconBg: 'rgba(137, 196, 212, 0.18)',
    },
    {
        key: 'tip-breathe',
        icon: '🍃',
        title: 'Breathe. Relax. Reset.',
        description: 'Take a few deep breaths when stressed. Your heart will thank you.',
        iconBg: 'rgba(107, 158, 120, 0.15)',
    },
    {
        key: 'tip-sleep',
        icon: '🌙',
        title: 'Sleep well',
        description: 'Good sleep is essential for a healthy heart and mind.',
        iconBg: 'rgba(155, 125, 200, 0.15)',
    },
    {
        key: 'tip-move',
        icon: '🚶',
        title: 'Move your body',
        description: 'A short walk daily can improve your mood and heart health.',
        iconBg: 'rgba(232, 185, 90, 0.16)',
    },
];

export default function WellnessTips() {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(0.5rem, 1.2vh, 0.875rem)',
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
                <span>🌿</span> Daily Wellness Tips
            </p>

            {/* Tips list */}
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'clamp(0.35rem, 0.9vh, 0.625rem)',
                    flex: 1,
                    overflow: 'hidden',
                }}
            >
                {tips.map((tip) => (
                    <div
                        key={tip.key}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            background: 'rgba(255, 252, 245, 0.58)',
                            border: '1px solid rgba(107, 158, 120, 0.18)',
                            borderRadius: '1rem',
                            padding: 'clamp(0.5rem, 1.2vh, 0.75rem) clamp(0.625rem, 1.5vw, 0.875rem)',
                            transition: 'background 0.2s ease',
                            cursor: 'default',
                            flexShrink: 0,
                        }}
                    >
                        {/* Icon badge */}
                        <div
                            style={{
                                width: 'clamp(36px, 5vw, 44px)',
                                height: 'clamp(36px, 5vw, 44px)',
                                borderRadius: '0.75rem',
                                background: tip.iconBg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
                                flexShrink: 0,
                            }}
                        >
                            {tip.icon}
                        </div>

                        {/* Text */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <p
                                style={{
                                    fontSize: 'clamp(0.8rem, 1.5vw, 0.9375rem)',
                                    fontWeight: 700,
                                    color: 'var(--foreground)',
                                    lineHeight: 1.3,
                                    marginBottom: '0.2rem',
                                }}
                            >
                                {tip.title}
                            </p>
                            <p
                                style={{
                                    fontSize: 'clamp(0.6875rem, 1.2vw, 0.8125rem)',
                                    fontWeight: 500,
                                    color: 'var(--muted-foreground)',
                                    lineHeight: 1.5,
                                }}
                            >
                                {tip.description}
                            </p>
                        </div>

                        {/* Chevron */}
                        <div
                            style={{
                                color: 'var(--muted-foreground)',
                                flexShrink: 0,
                                opacity: 0.5,
                            }}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
