/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#05070B',
          900: '#090D14',
          850: '#0E1420',
          800: '#141C2E',
          700: '#1E2A42',
        },
        cyan: {
          glow: '#00F0FF',
          accent: '#00A3FF',
          deep: '#0066CC',
        },
        steel: {
          100: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(circle, rgba(0, 240, 255, 0.08) 1px, transparent 1px)",
        'hud-line': "linear-gradient(90deg, rgba(0,240,255,0.3) 0%, rgba(0,240,255,0.05) 50%, transparent 100%)",
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 4s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        }
      }
    },
  },
  plugins: [],
}
