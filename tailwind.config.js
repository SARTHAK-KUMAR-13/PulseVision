/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'class',
    theme: {
        container: {
        center: true,
        padding: '1rem',
        },
        extend: {
        colors: {
            background: { DEFAULT: 'var(--background)' },
            foreground: { DEFAULT: 'var(--foreground)' },
            primary: {
            DEFAULT: 'var(--primary)',
            foreground: 'var(--primary-foreground)',
            },
            secondary: {
            DEFAULT: 'var(--secondary)',
            foreground: 'var(--secondary-foreground)',
            },
            accent: {
            DEFAULT: 'var(--accent)',
            foreground: 'var(--accent-foreground)',
            },
            muted: {
            DEFAULT: 'var(--muted)',
            foreground: 'var(--muted-foreground)',
            },
            card: {
            DEFAULT: 'var(--card)',
            foreground: 'var(--card-foreground)',
            },
            border: { DEFAULT: 'var(--border)' },
            input: { DEFAULT: 'var(--input)' },
            ring: { DEFAULT: 'var(--ring)' },
            sage: {
            50: 'var(--sage-50)',
            100: 'var(--sage-100)',
            200: 'var(--sage-200)',
            300: 'var(--sage-300)',
            400: 'var(--sage-400)',
            500: 'var(--sage-500)',
            600: 'var(--sage-600)',
            },
            coral: {
            400: 'var(--coral-400)',
            500: 'var(--coral-500)',
            },
            sky: {
            300: 'var(--sky-300)',
            400: 'var(--sky-400)',
            },
            cream: {
            100: 'var(--cream-100)',
            200: 'var(--cream-200)',
            300: 'var(--cream-300)',
            },
        },
        borderRadius: {
            DEFAULT: 'var(--radius)',
            sm: 'calc(var(--radius) * 0.5)',
            md: 'var(--radius)',
            lg: 'calc(var(--radius) * 1.25)',
            xl: 'calc(var(--radius) * 1.5)',
            '2xl': 'calc(var(--radius) * 2)',
            full: '9999px',
        },
        fontFamily: {
            sans: ['var(--font-sans)', 'sans-serif'],
        },
        boxShadow: {
            glass: '0 8px 32px rgba(44, 62, 45, 0.12), 0 2px 8px rgba(44, 62, 45, 0.06)',
            'glass-lg': '0 16px 48px rgba(44, 62, 45, 0.16), 0 4px 16px rgba(44, 62, 45, 0.08)',
            primary: '0 4px 20px rgba(107, 158, 120, 0.4)',
            coral: '0 4px 24px rgba(232, 115, 90, 0.45)',
        },
        backdropBlur: {
            xs: '4px',
            sm: '8px',
            md: '16px',
            lg: '20px',
            xl: '24px',
        },
        keyframes: {
            shimmer: {
            '0%': { backgroundPosition: '-200% 0' },
            '100%': { backgroundPosition: '200% 0' },
            },
        },
        animation: {
            shimmer: 'shimmer 2s linear infinite',
        },
        },
    },
    plugins: [require('@tailwindcss/typography')],
};