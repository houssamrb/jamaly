/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette Jamaly officielle
        cream:   '#FAF7F4',   // fond principal
        primary: '#8B3A52',   // rose foncé (boutons CTA, actif)
        accent:  '#C4706B',   // terracotta (hover, tags)
        dark:    '#1A1412',   // texte principal
        muted:   '#8B7355',   // texte secondaire
        border:  '#E8E0D8',   // séparateurs
        card:    '#FFFFFF',   // cartes
        soft:    '#F5EDE8',   // fond secondaire
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body:    ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl2': '16px',
        'xl3': '24px',
      },
      boxShadow: {
        'card':  '0 2px 12px rgba(26,20,18,0.06)',
        'card-hover': '0 4px 20px rgba(26,20,18,0.10)',
        'btn':   '0 2px 8px rgba(139,58,82,0.3)',
      },
    },
  },
  plugins: [],
}
