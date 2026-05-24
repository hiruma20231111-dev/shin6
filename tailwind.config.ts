import type { Config } from 'tailwindcss';

// テーマカラーはCSS変数経由で渡し、士業切替時に親要素のCSS変数だけを差し替えれば
// 全コンポーネントの色が一括で切り替わる構成にする。
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        'primary-dark': 'var(--color-primary-dark)',
        'primary-light': 'var(--color-primary-light)',
        'primary-soft': 'var(--color-primary-soft)',
        accent: 'var(--color-accent)',
        surface: 'var(--color-surface)',
        ink: '#1a1a1a',
        'ink-soft': '#4a4a4a',
        'ink-mute': '#8a8a8a',
        line: '#e5e1da',
        paper: '#fbfaf7',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
      },
      maxWidth: {
        content: '1120px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInSubtle: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out forwards',
        fadeInSubtle: 'fadeInSubtle 0.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;
