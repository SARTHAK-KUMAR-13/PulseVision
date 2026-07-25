import React from 'react';
import LearnMoreBackground from './components/LearnMoreBackground';
import LearnMoreHeader from './components/LearnMoreHeader';
import AboutPulseVision from './components/AboutPulseVision';
import CreatorSection from './components/CreatorSection';
import MissionSection from './components/MissionSection';

export default function LearnMorePage() {
    return (
        <>
        {/* Fixed background layer */}
        <LearnMoreBackground />

        {/* Scrollable content layer — fixed container so html/body overflow:hidden is respected */}
        <div
            style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10,
            overflowY: 'auto',
            overflowX: 'hidden',
            }}
        >
            {/* Header — app bar + page title */}
            <LearnMoreHeader />

            {/* Main content */}
            <div
            className="learn-more-content"
            style={{
                padding: 'clamp(1.25rem, 3vw, 2rem) clamp(1rem, 4vw, 2.5rem) clamp(1rem, 2vh, 1.5rem)',
                maxWidth: '1050px',
                margin: '0 auto',
            }}
            >
            {/* Master glass card */}
            <div
                className="glass-card fade-in-up"
                style={{
                    padding: 'clamp(1.35rem, 3vw, 2rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'clamp(1.1rem, 2vh, 1.5rem)',
                }}
            >
                {/* About section */}
                <AboutPulseVision />

                {/* Divider */}
                <div
                style={{
                    height: '1px',
                    background: 'rgba(107, 158, 120, 0.2)',
                    borderRadius: '1px',
                }}
                />

                {/* Bottom two-column section */}
                <div className="lm-bottom-grid">
                <CreatorSection />
                <MissionSection />
                </div>
            </div>

            {/* Bottom breathing room */}
            <div style={{ height: 'clamp(0.5rem, 2vh, 1rem)' }} />
            </div>
        </div>

        {/* Responsive grid styles */}
        <style>{`
            .lm-bottom-grid {
            display: flex;
            flex-direction: row;
            gap: clamp(0.75rem, 2vw, 1.25rem);
            align-items: flex-start;
            }

            .lm-about-grid {
            display: flex;
            flex-direction: row;
            gap: clamp(1rem, 3vw, 2rem);
            align-items: flex-start;
            }

            .lm-about-image {
            flex-shrink: 0;
            width: clamp(130px, 22vw, 210px);
            }

            .lm-feature-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 0.625rem;
            }

            @media (max-width: 680px) {
            .lm-bottom-grid {
                flex-direction: column;
            }

            .lm-about-grid {
                flex-direction: column;
                align-items: center;
            }

            .lm-about-image {
                width: clamp(110px, 40vw, 160px);
            }

            .lm-feature-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            }
        `}</style>
        </>
    );
}
