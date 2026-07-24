'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { toast } from 'sonner';
import AppLogo from '@/components/ui/AppLogo';

type LoginFormData = {
    email: string;
    password: string;
    remember: boolean;
};

type SignupFormData = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    terms: boolean;
};

// Backend integration point: replace with POST /api/auth/login
async function mockLogin(data: LoginFormData): Promise<void> {
    await new Promise((r) => setTimeout(r, 1200));
    if (data.email === 'demo@pulsevision.app' && data.password === 'Wellness2026!') {
        return;
    }
    throw new Error('Invalid credentials — use the demo account below to sign in');
}

// Backend integration point: replace with POST /api/auth/register
async function mockSignup(_data: SignupFormData): Promise<void> {
    await new Promise((r) => setTimeout(r, 1400));
}

export default function AuthCard() {
    const [tab, setTab] = useState<'login' | 'signup'>('login');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const loginForm = useForm<LoginFormData>({
        defaultValues: { email: '', password: '', remember: false },
    });

    const signupForm = useForm<SignupFormData>({
        defaultValues: { name: '', email: '', password: '', confirmPassword: '', terms: false },
    });

    const handleLogin = loginForm.handleSubmit(async (data) => {
        setIsLoading(true);
        try {
        await mockLogin(data);
        toast.success('Welcome back! 🌿', { description: 'Redirecting to your dashboard...' });
        setTimeout(() => { window.location.href = '/home-page'; }, 800);
        } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Login failed. Please try again.';
        loginForm.setError('email', { message });
        toast.error('Login failed', { description: message });
        } finally {
        setIsLoading(false);
        }
    });

    const handleSignup = signupForm.handleSubmit(async (data) => {
        if (data.password !== data.confirmPassword) {
        signupForm.setError('confirmPassword', { message: 'Passwords do not match' });
        return;
        }
        setIsLoading(true);
        try {
        await mockSignup(data);
        toast.success('Account created! 🌸', { description: 'Welcome to PulseVision.' });
        setTimeout(() => { window.location.href = '/home-page'; }, 800);
        } catch {
        toast.error('Signup failed', { description: 'Please try again.' });
        } finally {
        setIsLoading(false);
        }
    });

    return (
        <div
        className="glass-card"
        style={{
            width: '100%',
            maxWidth: '420px',
            padding: 'clamp(1.5rem, 4vh, 2.5rem) clamp(1.25rem, 4vw, 2rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            maxHeight: '95vh',
            overflowY: 'auto',
        }}
        >
        {/* Brand */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div className="flex items-center gap-2">
            <AppLogo size={40} />
            <span style={{ fontWeight: 800, fontSize: '1.375rem', color: 'var(--sage-600)', letterSpacing: '-0.02em' }}>
                PulseVision
            </span>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--muted-foreground)', fontWeight: 500, textAlign: 'center' }}>
            Your gentle AI health companion
            </p>
        </div>

        {/* Tab switcher */}
        <div
            style={{
            display: 'flex',
            background: 'rgba(107, 158, 120, 0.1)',
            borderRadius: '1rem',
            padding: '0.25rem',
            gap: '0.25rem',
            }}
        >
            {(['login', 'signup'] as const).map((t) => (
            <button
                key={`tab-${t}`}
                onClick={() => setTab(t)}
                style={{
                flex: 1,
                padding: '0.5rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '0.875rem',
                transition: 'all 0.2s ease',
                ...(tab === t
                    ? {
                        background: 'linear-gradient(135deg, #6B9E78 0%, #4A7A5C 100%)',
                        color: '#FFFFFF',
                        boxShadow: '0 2px 12px rgba(107, 158, 120, 0.35)',
                    }
                    : {
                        background: 'transparent',
                        color: 'var(--muted-foreground)',
                    }),
                }}
            >
                {t === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
            ))}
        </div>

        {/* Login Form */}
        {tab === 'login' && (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--foreground)' }}>
                Email address
                </label>
                <input
                {...loginForm.register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                })}
                type="email"
                placeholder="you@example.com"
                className={`input-field${loginForm.formState.errors.email ? ' input-field-error' : ''}`}
                />
                {loginForm.formState.errors.email && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coral-400)', fontWeight: 500 }}>
                    {loginForm.formState.errors.email.message}
                </p>
                )}
            </div>

            {/* Password */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--foreground)' }}>
                    Password
                </label>
                <button
                    type="button"
                    style={{
                    fontSize: '0.75rem',
                    color: 'var(--sage-500)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    padding: 0,
                    }}
                >
                    Forgot password?
                </button>
                </div>
                <div style={{ position: 'relative' }}>
                <input
                    {...loginForm.register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className={`input-field${loginForm.formState.errors.password ? ' input-field-error' : ''}`}
                    style={{ paddingRight: '2.75rem' }}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--muted-foreground)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: 0,
                    }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                    {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                    ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                    )}
                </button>
                </div>
                {loginForm.formState.errors.password && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coral-400)', fontWeight: 500 }}>
                    {loginForm.formState.errors.password.message}
                </p>
                )}
            </div>

            {/* Remember me */}
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                {...loginForm.register('remember')}
                type="checkbox"
                style={{ accentColor: 'var(--primary)', width: 15, height: 15 }}
                />
                <span style={{ fontSize: '0.8125rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
                Remember me for 30 days
                </span>
            </label>

            {/* Submit */}
            <button
                type="submit"
                disabled={isLoading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', opacity: isLoading ? 0.8 : 1 }}
            >
                {isLoading ? (
                <>
                    <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ animation: 'spin 1s linear infinite' }}
                    >
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Signing in...
                </>
                ) : (
                <>
                    <span>🌿</span>
                    Sign In
                </>
                )}
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>or continue with</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>

            {/* Social buttons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="social-btn" style={{ flex: 1 }}>
                <svg width="16" height="16" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
                </button>
                <button type="button" className="social-btn" style={{ flex: 1 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
                </button>
            </div>

            {/* Demo credentials */}
            <DemoCredentialsBox
                onUse={() => {
                loginForm.setValue('email', 'demo@pulsevision.app');
                loginForm.setValue('password', 'Wellness2026!');
                }}
            />
            </form>
        )}

        {/* Signup Form */}
        {tab === 'signup' && (
            <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--foreground)' }}>
                Full name
                </label>
                <input
                {...signupForm.register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })}
                type="text"
                placeholder="Sakura Yamamoto"
                className={`input-field${signupForm.formState.errors.name ? ' input-field-error' : ''}`}
                />
                {signupForm.formState.errors.name && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coral-400)', fontWeight: 500 }}>
                    {signupForm.formState.errors.name.message}
                </p>
                )}
            </div>

            {/* Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--foreground)' }}>
                Email address
                </label>
                <input
                {...signupForm.register('email', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                })}
                type="email"
                placeholder="you@example.com"
                className={`input-field${signupForm.formState.errors.email ? ' input-field-error' : ''}`}
                />
                {signupForm.formState.errors.email && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coral-400)', fontWeight: 500 }}>
                    {signupForm.formState.errors.email.message}
                </p>
                )}
            </div>

            {/* Password */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--foreground)' }}>
                Password
                </label>
                <p style={{ fontSize: '0.6875rem', color: 'var(--muted-foreground)', fontWeight: 500, marginTop: '-0.2rem' }}>
                Must be at least 8 characters
                </p>
                <div style={{ position: 'relative' }}>
                <input
                    {...signupForm.register('password', {
                    required: 'Password is required',
                    minLength: { value: 8, message: 'At least 8 characters required' },
                    })}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className={`input-field${signupForm.formState.errors.password ? ' input-field-error' : ''}`}
                    style={{ paddingRight: '2.75rem' }}
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--muted-foreground)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: 0,
                    }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                    {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                    ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                    )}
                </button>
                </div>
                {signupForm.formState.errors.password && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coral-400)', fontWeight: 500 }}>
                    {signupForm.formState.errors.password.message}
                </p>
                )}
            </div>

            {/* Confirm password */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--foreground)' }}>
                Confirm password
                </label>
                <div style={{ position: 'relative' }}>
                <input
                    {...signupForm.register('confirmPassword', { required: 'Please confirm your password' })}
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className={`input-field${signupForm.formState.errors.confirmPassword ? ' input-field-error' : ''}`}
                    style={{ paddingRight: '2.75rem' }}
                />
                <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--muted-foreground)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: 0,
                    }}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                    {showConfirmPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                    ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                    )}
                </button>
                </div>
                {signupForm.formState.errors.confirmPassword && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coral-400)', fontWeight: 500 }}>
                    {signupForm.formState.errors.confirmPassword.message}
                </p>
                )}
            </div>

            {/* Terms */}
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                {...signupForm.register('terms', { required: 'You must accept the terms' })}
                type="checkbox"
                style={{ accentColor: 'var(--primary)', width: 15, height: 15, marginTop: '0.1rem', flexShrink: 0 }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontWeight: 500, lineHeight: 1.5 }}>
                I agree to the{' '}
                <span style={{ color: 'var(--sage-500)', fontWeight: 600, cursor: 'pointer' }}>Terms of Service</span>
                {' '}and{' '}
                <span style={{ color: 'var(--sage-500)', fontWeight: 600, cursor: 'pointer' }}>Privacy Policy</span>
                </span>
            </label>
            {signupForm.formState.errors.terms && (
                <p style={{ fontSize: '0.75rem', color: 'var(--coral-400)', fontWeight: 500, marginTop: '-0.5rem' }}>
                {signupForm.formState.errors.terms.message}
                </p>
            )}

            {/* Submit */}
            <button
                type="submit"
                disabled={isLoading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', opacity: isLoading ? 0.8 : 1 }}
            >
                {isLoading ? (
                <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    style={{ animation: 'spin 1s linear infinite' }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Creating account...
                </>
                ) : (
                <>
                    <span>🌸</span>
                    Create Account
                </>
                )}
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>or sign up with</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" className="social-btn" style={{ flex: 1 }}>
                <svg width="16" height="16" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
                </button>
                <button type="button" className="social-btn" style={{ flex: 1 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
                </button>
            </div>
            </form>
        )}

        {/* Back to home */}
        <div style={{ textAlign: 'center' }}>
            <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--sage-500)', fontWeight: 600, cursor: 'pointer' }}>
                ← Back to home
            </span>
            </Link>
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

function DemoCredentialsBox({ onUse }: { onUse: () => void }) {
    return (
        <div
        style={{
            background: 'rgba(107, 158, 120, 0.08)',
            border: '1px dashed rgba(107, 158, 120, 0.4)',
            borderRadius: '0.875rem',
            padding: '0.75rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
        }}
        >
        <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--sage-600)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            🌿 Demo Account
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
                demo@pulsevision.app
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontWeight: 500 }}>
                Wellness2026!
            </p>
            </div>
            <button
            type="button"
            onClick={onUse}
            style={{
                background: 'linear-gradient(135deg, #6B9E78 0%, #4A7A5C 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '0.625rem',
                padding: '0.4rem 0.875rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
            }}
            >
            Use this
            </button>
        </div>
        </div>
    );
}