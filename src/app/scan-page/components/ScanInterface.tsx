'use client';
import React, { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';
import dynamic from 'next/dynamic';

const ScanProgressChart = dynamic(() => import('./ScanProgressChart'), { ssr: false });

type ScanState = 'idle' | 'scanning' | 'processing' | 'done';

const checklistItems = [
    { key: 'checklist-lighting', icon: '☀️', label: 'Good Lighting', description: 'Bright, even light on your face' },
    { key: 'checklist-face', icon: '🙂', label: 'Face Centered', description: 'Look directly at camera' },
    { key: 'checklist-pose', icon: '🧘', label: 'Steady Pose', description: 'Hold still for 30 seconds' },
];

// Mock health results — Backend integration point: replace with POST /api/scans/analyze
const mockResults = {
    heartRate: { value: 74, unit: 'BPM', status: 'Normal', color: '#E8735A' },
    bloodPressure: { value: '116/74', unit: 'mmHg', status: 'Normal', color: '#89C4D4' },
    signalQuality: { value: 96, unit: '%', status: 'Excellent', color: '#6B9E78' },
    confidence: { value: 91, unit: '%', status: 'High', color: '#9B7DC8' },
};

export default function ScanInterface() {
    const [scanState, setScanState] = useState<ScanState>('idle');
    const [progress, setProgress] = useState(0);
    const [checksPassed, setChecksPassed] = useState([false, false, false]);
    const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Simulate checklist items passing one by one
    useEffect(() => {
        const timers: ReturnType<typeof setTimeout>[] = [];
        timers.push(setTimeout(() => setChecksPassed([true, false, false]), 600));
        timers.push(setTimeout(() => setChecksPassed([true, true, false]), 1100));
        timers.push(setTimeout(() => setChecksPassed([true, true, true]), 1600));
        return () => timers.forEach(clearTimeout);
    }, []);

    const startScan = () => {
    if (scanState === 'scanning') return;
    setScanState('scanning');
    setProgress(0);
    toast.info('Scan started 🌿', {
        id: 'scan-start',
        description: 'Hold still and look at the camera',
    });

    progressRef.current = setInterval(() => {
        setProgress((prev) => {
            if (prev >= 100) {
            clearInterval(progressRef.current!);
            setScanState('processing');
            setTimeout(() => {
                setScanState('done');
                toast.success('Scan complete! ❤️', {
                    id: 'scan-complete',
                    description: 'Your vitals look great today.',
                });
            }, 1500);
            return 100;
            }
            return prev + 100 / 30; // ~30 steps over 3s
        });
        }, 100);
    };

    const resetScan = () => {
        if (progressRef.current) clearInterval(progressRef.current);
        setScanState('idle');
        setProgress(0);
    };

    const circumference = 2 * Math.PI * 70; // radius 70

    return (
        <div
        style={{
            position: 'absolute',
            inset: 0,
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'clamp(4.5rem, 10vh, 6.5rem) clamp(1rem, 4vw, 2rem) clamp(1.5rem, 4vh, 2.5rem)',
        }}
        >
        {/* Camera viewfinder */}
        <div
            style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'clamp(0.5rem, 1.5vh, 1rem)',
            flex: 1,
            justifyContent: 'center',
            }}
        >
            {/* Viewfinder circle */}
            <div style={{ position: 'relative', width: 'clamp(160px, 35vw, 220px)', height: 'clamp(160px, 35vw, 220px)' }}>
            {/* Outer pulse rings */}
            {scanState === 'scanning' && (
                <>
                <div
                    className="camera-ring-outer"
                    style={{
                    position: 'absolute',
                    inset: '-16px',
                    borderRadius: '50%',
                    border: '2px solid rgba(232, 115, 90, 0.3)',
                    pointerEvents: 'none',
                    }}
                />
                <div
                    style={{
                    position: 'absolute',
                    inset: '-8px',
                    borderRadius: '50%',
                    border: '2px solid rgba(232, 115, 90, 0.5)',
                    animation: 'cameraRingPulse 2.5s ease-in-out infinite 0.5s',
                    pointerEvents: 'none',
                    }}
                />
                </>
            )}

            {/* SVG progress ring */}
            <svg
                style={{
                position: 'absolute',
                inset: '-6px',
                width: 'calc(100% + 12px)',
                height: 'calc(100% + 12px)',
                transform: 'rotate(-90deg)',
                zIndex: 2,
                pointerEvents: 'none',
                }}
                viewBox="0 0 152 152"
            >
                <circle
                cx="76"
                cy="76"
                r="70"
                fill="none"
                stroke="rgba(107, 158, 120, 0.15)"
                strokeWidth="4"
                />
                {scanState !== 'idle' && (
                <circle
                    cx="76"
                    cy="76"
                    r="70"
                    fill="none"
                    stroke={scanState === 'done' ? '#6B9E78' : '#E8735A'}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - (circumference * progress) / 100}
                    style={{ transition: 'stroke-dashoffset 0.1s linear' }}
                />
                )}
            </svg>

            {/* Camera circle */}
            <div
                style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, rgba(137, 196, 212, 0.3) 0%, rgba(107, 158, 120, 0.2) 100%)',
                border: '3px solid rgba(255, 252, 245, 0.6)',
                boxShadow: '0 8px 32px rgba(44, 62, 45, 0.25), inset 0 2px 8px rgba(255,252,245,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 1,
                }}
            >
                {scanState === 'idle' && (
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                    <div style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', marginBottom: '0.5rem' }}>📷</div>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,252,245,0.9)', fontWeight: 600, textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
                    Camera ready
                    </p>
                </div>
                )}
                {scanState === 'scanning' && (
                <div style={{ textAlign: 'center' }}>
                    <div
                    style={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        background: '#E8735A',
                        margin: '0 auto',
                        boxShadow: '0 0 20px rgba(232, 115, 90, 0.8)',
                    }}
                    className="scan-dot"
                    />
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,252,245,0.9)', fontWeight: 600, marginTop: '0.5rem', textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
                    {Math.round(progress)}%
                    </p>
                </div>
                )}
                {scanState === 'processing' && (
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', animation: 'spin 1s linear infinite', display: 'inline-block' }}>⚙️</div>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,252,245,0.9)', fontWeight: 600, marginTop: '0.5rem', textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
                    Analyzing...
                    </p>
                </div>
                )}
                {scanState === 'done' && (
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2.5rem' }} className="heart-beat">❤️</div>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,252,245,0.9)', fontWeight: 600, marginTop: '0.5rem', textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
                    Done!
                    </p>
                </div>
                )}
            </div>
            </div>

            {/* Results panel — shown after done */}
            {scanState === 'done' && (
            <div
                className="glass-card fade-in-up"
                style={{
                width: '100%',
                maxWidth: '380px',
                padding: '0.75rem 0.875rem',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.5rem',
                }}
            >
                <p
                style={{
                    gridColumn: '1 / -1',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--sage-600)',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    marginBottom: '0.125rem',
                }}
                >
                🌿 Your Results
                </p>
                {Object.entries(mockResults).map(([key, r]) => (
                <div
                    key={`result-${key}`}
                    style={{
                    background: `rgba(${hexToRgb(r.color)}, 0.08)`,
                    borderRadius: '0.875rem',
                    padding: '0.5rem 0.625rem',
                    border: `1px solid rgba(${hexToRgb(r.color)}, 0.2)`,
                    }}
                >
                    <p style={{ fontSize: '0.6rem', fontWeight: 600, color: 'var(--muted-foreground)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    {key === 'heartRate' ? 'Heart Rate' : key === 'bloodPressure' ? 'Blood Pressure' : key === 'signalQuality' ? 'Signal Quality' : 'AI Confidence'}
                    </p>
                    <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 800, color: r.color, fontVariantNumeric: 'tabular-nums', lineHeight: 1.2 }}>
                    {r.value}
                    <span style={{ fontSize: '0.625rem', fontWeight: 600, color: 'var(--muted-foreground)', marginLeft: '0.2rem' }}>{r.unit}</span>
                    </p>
                    <p style={{ fontSize: '0.6rem', fontWeight: 600, color: r.color, opacity: 0.8 }}>{r.status}</p>
                </div>
                ))}
                <ScanProgressChart />
            </div>
            )}

            {/* Checklist tips */}
            {scanState !== 'done' && (
            <div
                className="glass-card"
                style={{
                width: '100%',
                maxWidth: '380px',
                padding: '0.75rem 0.875rem',
                }}
            >
                <p
                style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    color: 'var(--muted-foreground)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginBottom: '0.5rem',
                    textAlign: 'center',
                }}
                >
                For accurate results
                </p>
                <div style={{ display: 'flex', gap: '0.625rem' }}>
                {checklistItems.map((item, i) => (
                    <div key={item.key} className="checklist-item-ok" style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: 'clamp(1rem, 2.5vw, 1.375rem)' }}>{item.icon}</span>
                    <span
                        style={{
                        fontSize: '0.6rem',
                        fontWeight: 600,
                        color: checksPassed[i] ? 'var(--sage-500)' : 'var(--muted-foreground)',
                        letterSpacing: '0.02em',
                        }}
                        className="text-tip-label"
                    >
                        {item.label}
                    </span>
                    <div
                        style={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        background: checksPassed[i] ? 'linear-gradient(135deg, #6B9E78, #4A7A5C)' : 'rgba(107, 158, 120, 0.15)',
                        border: checksPassed[i] ? 'none' : '1.5px solid rgba(107, 158, 120, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        flexShrink: 0,
                        }}
                    >
                        {checksPassed[i] && (
                        <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        )}
                    </div>
                    </div>
                ))}
                </div>
            </div>
            )}
        </div>

        {/* Bottom CTA */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', width: '100%', maxWidth: '340px' }}>
            {scanState === 'done' ? (
            <>
                <button
                onClick={resetScan}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', fontSize: 'clamp(0.9rem, 2vw, 1.0625rem)' }}
                >
                <span>🔄</span>
                Scan Again
                </button>
                <button
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
                >
                <span>📋</span>
                Save to History
                </button>
            </>
            ) : (
            <button
                onClick={scanState === 'idle' ? startScan : undefined}
                disabled={scanState === 'scanning' || scanState === 'processing'}
                className="btn-coral"
                style={{
                width: '100%',
                justifyContent: 'center',
                fontSize: 'clamp(0.9rem, 2.5vw, 1.0625rem)',
                opacity: scanState === 'processing' ? 0.7 : 1,
                }}
            >
                {scanState === 'idle' && (
                <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 7l-7 5 7 5V7z" />
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                    Start Scan
                </>
                )}
                {scanState === 'scanning' && (
                <>
                    <div
                    style={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        background: 'white',
                        animation: 'heartBeat 1.2s ease-in-out infinite',
                        display: 'inline-block',
                    }}
                    />
                    Scanning... {Math.round(progress)}%
                </>
                )}
                {scanState === 'processing' && (
                <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    style={{ animation: 'spin 1s linear infinite' }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Processing vitals...
                </>
                )}
            </button>
            )}

            {/* Reassurance text */}
            {scanState === 'idle' && (
            <p style={{ fontSize: '0.6875rem', color: 'rgba(255,252,245,0.75)', fontWeight: 500, textAlign: 'center', textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}>
                🔒 Your camera data never leaves your device
            </p>
            )}
        </div>

        <style>{`
            @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
            }
        `}</style>
        </div>
    );
}

function hexToRgb(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return '107, 158, 120';
    return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}