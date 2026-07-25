import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function LearnMoreBackground() {
    return (
        <>
        {/* Landscape background — fixed so it stays behind scrolling content */}
        <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden' }}>
            <AppImage
            src="/assets/images/background-1782803206804.png"
            alt="Peaceful illustrated landscape with mountains, lake, village and wildflowers"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
            unoptimized={false}
            />
        </div>

        {/* Dim overlay — same as scan page for readability */}
        <div
            className="scan-overlay-dim"
            style={{ position: 'fixed', inset: 0, zIndex: 1 }}
        />

        {/* Grainy vintage texture */}
        <div
            className="grainy-overlay"
            style={{ position: 'fixed', inset: 0, zIndex: 2 }}
        />

        {/* Edge vignette */}
        <div
            className="vintage-vignette"
            style={{ position: 'fixed', inset: 0, zIndex: 3 }}
        />
        </>
    );
}
