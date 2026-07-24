import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function SceneBackground() {
    return (
        <>
        {/* Background landscape — cover fill */}
        <div
            style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            overflow: 'hidden',
            }}
        >
            <AppImage
            src="/assets/images/background-1782803206804.png"
            alt="Peaceful illustrated landscape with mountains, lake, village, clouds and wildflowers in a soft watercolor style"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center bottom' }}
            unoptimized={false}
            />
        </div>

        {/* Rabbit companion — anchored bottom-center on pathway */}
        <div
            style={{
            position: 'absolute',
            bottom: 'var(--rabbit-bottom)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            width: 'var(--rabbit-width)',
            maxWidth: 'clamp(68px, 20vh, 200px)',
            pointerEvents: 'none',
            }}
        >
            <div className="rabbit-float">
            <AppImage
                src="/assets/images/rabbit-1782803210401.png"
                alt="Cute white rabbit companion with green scarf sitting on the pathway"
                width={200}
                height={240}
                priority
                sizes="(max-width: 768px) 100px, 200px"
                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                unoptimized={false}
            />
            </div>
        </div>
        </>
    );
}
