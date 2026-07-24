import React from 'react';
import AuthScene from './components/AuthScene';
import AuthCard from './components/AuthCard';

export default function SignUpLoginPage() {
    return (
        <div className="screen-fixed">
        {/* Background scene */}
        <AuthScene />

        {/* Grainy overlay */}
        <div className="grainy-overlay" />
        <div className="vintage-vignette" />

        {/* Auth card — centered */}
        <div
            style={{
            position: 'absolute',
            inset: 0,
            zIndex: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            }}
        >
            <AuthCard />
        </div>
        </div>
    );
}