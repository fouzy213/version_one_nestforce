import { Fragment, useRef, useEffect, useState } from 'react';

// ── Icônes SVG inline — correspondance exacte avec la maquette ────────────────

function AlarmClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Cadran */}
      <circle cx="12" cy="13" r="7.5" />
      {/* Aiguilles */}
      <polyline points="12,9.5 12,13 14.5,15.5" />
      {/* Sonneries */}
      <line x1="5.5" y1="4.5" x2="3.5" y2="7" />
      <line x1="18.5" y1="4.5" x2="20.5" y2="7" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function PersonBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Tête */}
      <circle cx="12" cy="6.5" r="3.5" />
      {/* Corps / épaules */}
      <path d="M5 20a7 7 0 0 1 14 0" />
      {/* Barre de base */}
      <line x1="2" y1="21" x2="22" y2="21" />
    </svg>
  );
}

// ── Données des piliers ───────────────────────────────────────────────────────

const pillars = [
  {
    id: 'efficacite',
    Icon: AlarmClockIcon,
    title: 'EFFICACITÉ',
    lines: ['Neutralisation instantanée.'],
  },
  {
    id: 'securite',
    Icon: GearIcon,
    title: 'SÉCURITÉ',
    lines: ['Aucun dommage irréversible.', '(Zone AC-3)'],
  },
  {
    id: 'expertise',
    Icon: PersonBadgeIcon,
    title: 'EXPERTISE',
    lines: ["Co-conçu avec les forces de l'ordre", 'et le milieu médical.'],
  },
];

// ── Composant ─────────────────────────────────────────────────────────────────

export default function Pillars() {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setIsInView(true); },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pillars"
      className="bg-hero relative overflow-hidden"
      aria-label="Nos trois piliers"
    >
      {/* Halo bleu droit */}
      <div
        className="absolute inset-0 bg-glow-right pointer-events-none"
        aria-hidden="true"
      />

      <div className="section-container relative">
        {/* Première bordure haute — 2 cm au-dessus de la bordure principale */}
        <div className="border-t border-white/[0.12] mb-[2cm]" />

        {/* Bordure haute */}
        <div className="border-t border-white/[0.12]" />

        {/* Grille des piliers */}
        <div className="flex flex-col md:flex-row items-stretch py-16 md:py-20">
          {pillars.map((pillar, i) => (
            <Fragment key={pillar.id}>

              {/* ── Trait de liaison entre colonnes (desktop uniquement) ── */}
              {i > 0 && (
                <div
                  className="hidden md:block shrink-0 self-center
                             w-10 lg:w-16 xl:w-24
                             border-t border-white/[0.18]"
                  aria-hidden="true"
                />
              )}

              {/* ── Séparateur empilé (mobile uniquement) ─────────────── */}
              {i > 0 && (
                <div
                  className="md:hidden border-t border-white/[0.12] my-10"
                  aria-hidden="true"
                />
              )}

              {/* ── Pilier ─────────────────────────────────────────────── */}
              <div
                className={`flex-1 flex flex-col items-center text-center gap-4 md:gap-5 px-4 md:px-6 lg:px-10
                            rounded-xl py-6 transition-all duration-500
                            border border-transparent hover:border-electric/40
                            hover:shadow-[0_0_24px_rgba(29,114,232,0.2)]
                            ${isInView ? 'animate-pillar-reveal' : 'opacity-0'}`}
                style={isInView ? { animationDelay: `${i * 0.15}s` } : undefined}
              >
                {/* Icône */}
                <div className="w-12 h-12 md:w-14 md:h-14 text-white shrink-0 animate-pillar-icon-pulse">
                  <pillar.Icon />
                </div>

                {/* Titre */}
                <h3
                  className="font-ethnocentric uppercase leading-none text-white
                             text-2xl lg:text-[1.75rem] tracking-[0.13em]"
                >
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed max-w-[200px] md:max-w-none">
                  {pillar.lines.map((line, j) => (
                    <Fragment key={j}>
                      {line}
                      {j < pillar.lines.length - 1 && <br />}
                    </Fragment>
                  ))}
                </p>
              </div>

            </Fragment>
          ))}
        </div>

        {/* Bordure basse */}
        <div className="border-t border-white/[0.12]" />
      </div>
    </section>
  );
}
