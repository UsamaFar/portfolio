/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                serif: ['Instrument Serif', 'Georgia', 'serif'],
            },
            colors: {
                zinc: {
                    950: '#0a0a0a',
                    900: '#171717',
                    800: '#262626',
                    50: '#fafafa',
                }
            },
            animation: {
                'fade-in': 'fade-in 0.6s ease-out forwards',
                'slide-up': 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'reveal': 'reveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
            keyframes: {
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'slide-up': {
                    '0%': { opacity: '0', transform: 'translateY(40px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'reveal': {
                    '0%': { 'clip-path': 'inset(0 100% 0 0)' },
                    '100%': { 'clip-path': 'inset(0 0 0 0)' },
                }
            }
        },
	},
	plugins: [],
}
