/** @type {import('tailwindcss').Config} */
export default {
  // Purge automatique — tous les fichiers source scannés
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],

  theme: {
    // ─── Breakpoints mobile-first ────────────────────────────────────────────
    // Convention : on code d'abord le mobile, puis on surcharge avec sm/md/lg/xl
    screens: {
      sm: '480px',   // grands téléphones (landscape)
      md: '768px',   // tablettes
      lg: '1024px',  // petits laptops
      xl: '1280px',  // desktops
      '2xl': '1536px',
    },

    extend: {
      // ─── Couleurs du design system ──────────────────────────────────────────
      colors: {
        primary: {
          DEFAULT: '#1A3C5E', // bleu marine — confiance, industrie
          light:   '#2A5F8F', // hover / variante claire
          dark:    '#112840', // variante foncée (footer, sections sombres)
        },
        accent: {
          DEFAULT: '#F5A623', // orange électrique — énergie, CTA
          light:   '#FFC85E', // hover / badge clair
          dark:    '#D4880A', // état actif / pressed
        },
        electric: '#1D72E8',  // bleu électrique — titre Hero "L'IMPACT"
        danger:  '#D94F3D',   // rouge risque (pictogrammes, alertes)
        success: '#2E7D32',   // vert certification (badges normes)
        neutral: {
          900: '#111827',     // texte principal
          700: '#374151',     // texte corps secondaire
          600: '#4B5563',     // labels, sous-titres
          400: '#9CA3AF',     // placeholders, désactivé
          200: '#E5E7EB',     // bordures légères
          100: '#F3F4F6',     // fonds de sections alternées
          50:  '#F9FAFB',     // fonds très subtils
        },
        // Palette Hero (dark background)
        hero: {
          bg:     '#07101D',  // fond principal section Hero
          surface:'#0F1E30',  // surfaces élevées sur fond Hero
        },
      },

      // ─── Typographie ────────────────────────────────────────────────────────
      fontFamily: {
        sans:        ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display:     ['Sora', 'Inter', 'ui-sans-serif', 'sans-serif'],
        ethnocentric:['Ethnocentric', 'Barlow Condensed', 'Impact', 'sans-serif'],
        hero:        ['Barlow Condensed', 'Barlow', 'Impact', 'sans-serif'],
        statement:   ['Rajdhani', 'Barlow', 'sans-serif'],
        mono:        ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },

      fontSize: {
        // Échelle fluide — utilisée dans les composants
        xs:   ['0.75rem',  { lineHeight: '1rem' }],          // 12px
        sm:   ['0.875rem', { lineHeight: '1.25rem' }],        // 14px
        base: ['1rem',     { lineHeight: '1.625rem' }],       // 16px
        lg:   ['1.125rem', { lineHeight: '1.75rem' }],        // 18px
        xl:   ['1.25rem',  { lineHeight: '1.875rem' }],       // 20px
        '2xl':['1.5rem',   { lineHeight: '2rem' }],           // 24px
        '3xl':['1.875rem', { lineHeight: '2.375rem' }],       // 30px
        '4xl':['2.25rem',  { lineHeight: '2.75rem' }],        // 36px
        '5xl':['3rem',     { lineHeight: '1.2', letterSpacing: '-0.02em' }], // 48px — Hero
        '6xl':['3.75rem',  { lineHeight: '1.1', letterSpacing: '-0.03em' }], // 60px
      },

      fontWeight: {
        normal:   '400',
        medium:   '500',
        semibold: '600',
        bold:     '700',
        extrabold:'800',
      },

      // ─── Border radius ───────────────────────────────────────────────────────
      borderRadius: {
        none: '0',
        sm:   '0.25rem',   // 4px  — petits éléments
        DEFAULT:'0.375rem',// 6px  — inputs, selects
        md:   '0.5rem',    // 8px  — composants standards
        lg:   '0.75rem',   // 12px — cards compactes
        xl:   '0.875rem',  // 14px
        '2xl':'1rem',      // 16px — cards principales
        '3xl':'1.5rem',    // 24px — images produit
        full: '9999px',    // boutons, badges en pilule
      },

      // ─── Ombres ──────────────────────────────────────────────────────────────
      boxShadow: {
        card:      '0 4px 6px -1px rgba(0,0,0,0.07), 0 2px 4px -1px rgba(0,0,0,0.04)',
        'card-hover':'0 20px 25px -5px rgba(0,0,0,0.10), 0 10px 10px -5px rgba(0,0,0,0.04)',
        nav:       '0 1px 3px 0 rgba(0,0,0,0.08)',
        glow:      '0 0 20px rgba(245,166,35,0.35)',   // halo accent pour CTA
        'glow-primary':'0 0 24px rgba(26,60,94,0.25)',
      },

      // ─── Spacing (quelques tokens supplémentaires) ───────────────────────────
      spacing: {
        18:  '4.5rem',   // 72px
        22:  '5.5rem',   // 88px
        30:  '7.5rem',   // 120px — hauteur hero mobile
        section: '5rem', // alias sémantique padding section
      },

      // ─── Container centré responsive ─────────────────────────────────────────
      // Utilisé via la classe utilitaire .section-container dans index.css
      maxWidth: {
        container: '72rem', // 1152px — max-w du contenu principal
      },

      // ─── Animations ──────────────────────────────────────────────────────────
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.6' },
        },
        pillarReveal: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pillarIconPulse: {
          '0%, 100%': { filter: 'drop-shadow(0 0 8px rgba(29, 114, 232, 0.2))' },
          '50%':      { filter: 'drop-shadow(0 0 18px rgba(29, 114, 232, 0.5))' },
        },
      },
      animation: {
        'fade-up':  'fadeUp 0.5s ease-out both',
        'fade-in':  'fadeIn 0.4s ease-out both',
        'pulse-slow':'pulse 2.5s ease-in-out infinite',
        'pillar-reveal': 'pillarReveal 0.6s ease-out both',
        'pillar-icon-pulse': 'pillarIconPulse 3s ease-in-out infinite',
      },
    },
  },

  plugins: [],
};
