import React from 'react';
import ScanScene from './components/ScanScene';
import ScanHeader from './components/ScanHeader';
import ScanInterface from './components/ScanInterface';

export default function ScanPage() {
    return (
        <div className="screen-fixed">
        {/* Background scene */}
        <ScanScene />

        {/* Dim overlay */}
        <div
            className="scan-overlay-dim"
            style={{ position: 'absolute', inset: 0, zIndex: 5 }}
        />

        {/* Grainy overlay */}
        <div className="grainy-overlay" style={{ zIndex: 6 }} />
        <div className="vintage-vignette" style={{ zIndex: 7 }} />

        {/* Scan header */}
        <ScanHeader />

        {/* Main scan UI */}
        <ScanInterface />
        </div>
    );
}