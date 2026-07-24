import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function ScanScene() {
    return (
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}>
        <AppImage
            src="/assets/images/background-1782803206804.png"
            alt="Soft illustrated landscape background with gentle sky and meadow"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
            unoptimized={false}
        />
        </div>
    );
}