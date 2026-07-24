'use client';
import React from 'react';
import { ResponsiveContainer, LineChart, Line, Tooltip } from 'recharts';

// Mock heart rate waveform data
const waveformData = [
    { t: 0, v: 72 }, { t: 1, v: 74 }, { t: 2, v: 71 }, { t: 3, v: 85 },
    { t: 4, v: 70 }, { t: 5, v: 73 }, { t: 6, v: 76 }, { t: 7, v: 88 },
    { t: 8, v: 69 }, { t: 9, v: 74 }, { t: 10, v: 72 }, { t: 11, v: 82 },
];

export default function ScanProgressChart() {
    return (
        <div
        style={{
            gridColumn: '1 / -1',
            height: 48,
            marginTop: '0.25rem',
        }}
        >
        <p style={{ fontSize: '0.6rem', fontWeight: 600, color: 'var(--muted-foreground)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            Heart Rate Waveform
        </p>
        <ResponsiveContainer width="100%" height={36}>
            <LineChart data={waveformData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
            <Line
                type="monotone"
                dataKey="v"
                stroke="var(--coral-400)"
                strokeWidth={1.5}
                dot={false}
                isAnimationActive
            />
            <Tooltip
                contentStyle={{
                background: 'rgba(255, 252, 245, 0.92)',
                border: '1px solid rgba(107, 158, 120, 0.3)',
                borderRadius: '0.5rem',
                fontSize: '0.6875rem',
                fontFamily: 'var(--font-sans)',
                color: 'var(--foreground)',
                padding: '0.25rem 0.5rem',
                }}
                formatter={(val: number) => [`${val} BPM`, '']}
                labelFormatter={() => ''}
            />
            </LineChart>
        </ResponsiveContainer>
        </div>
    );
}