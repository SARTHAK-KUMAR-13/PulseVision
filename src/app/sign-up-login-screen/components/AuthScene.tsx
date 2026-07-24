import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function AuthScene() {
    return (
        <>
        {/* Background */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
            <AppImage
            src="/assets/images/background-1782803206804.png"
            alt="Peaceful illustrated landscape background with mountains, lake, and wildflowers"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 60%' }}
            unoptimized={false}
            />
        </div>

        {/* Soft overlay to ensure card readability */}
        <div
            style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background: 'rgba(245, 239, 224, 0.35)',
            backdropFilter: 'blur(2px)',
            }}
        />

        {/* Rabbit — lower left, smaller */}
        <div
            style={{
            position: 'absolute',
            bottom: '8%',
            left: 'clamp(1rem, 5vw, 4rem)',
            zIndex: 10,
            width: 'clamp(70px, 10vw, 120px)',
            pointerEvents: 'none',
            opacity: 0.9,
            }}
        >
            <div className="rabbit-float">
            <AppImage
                src="/assets/images/rabbit-1782803210401.png"
                alt="Cute white rabbit companion sitting quietly"
                width={120}
                height={144}
                sizes="(max-width: 768px) 70px, 120px"
                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                unoptimized={false}
            />
            </div>
        </div>
        </>
    );
}