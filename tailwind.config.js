module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 30% 95%)',
        accent: 'hsl(170 70% 50%)',
        primary: 'hsl(210 40% 35%)',
        surface: 'hsl(210 30% 100%)',
        text: 'hsl(210 40% 15%)',
        muted: 'hsl(210 20% 60%)',
        border: 'hsl(210 20% 85%)',
      },
      spacing: {
        xs: '8px',
        sm: '12px', 
        md: '16px',
        lg: '20px',
        xl: '24px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px', 
        lg: '16px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        glow: '0 0 20px hsla(170, 70%, 50%, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 200ms ease-in-out',
        'pulse-slow': 'pulse 2s infinite',
      },
      gridTemplateColumns: {
        'fluid': 'repeat(auto-fit, minmax(250px, 1fr))',
        '8': 'repeat(8, 1fr)',
      },
      gap: {
        gutter: '16px',
      },
    },
  },
  plugins: [],
}
