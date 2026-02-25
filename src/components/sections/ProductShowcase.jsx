import { useRef, useEffect, useState, useCallback, Fragment } from 'react';
import Icon from '../ui/Icon';

const COLORS = [
  { id: 'black', hex: '#1c1c1c', label: 'Noir',   ring: 'ring-white/70',   glow: 'rgba(255,255,255,0.25)', labelColor: 'text-white/80',  thumb: '/images/glove-noir-thumb.png' },
  { id: 'brown', hex: '#7B4A2D', label: 'Marron', ring: 'ring-amber-500',  glow: 'rgba(196,132,74,0.45)',  labelColor: 'text-amber-400', thumb: null },
];

const VIEWS = [
  {
    id: 'back', label: 'ARRIÈRE',
    images: {
      black: '/images/new_front_img.png',
      brown: '/images/glove-back-brown.png',
    },
  },
  {
    id: 'front', label: 'AVANT',
    images: {
      black: '/images/glove-stun-front..png',
      brown: '/images/glove-front-brown.png',
    },
  },
];

// ── Longueur des lignes — réglage individuel (px depuis chaque extrémité) ─────
// card  : espace entre le bord de la carte et le début de la ligne
// glove : espace entre la fin de la ligne et le point sur le gant
const LINE_CONFIG = [
  { card: 6, glove: 170 },   // ligne 1 — carte gauche
  { card: 12, glove: 181 },   // ligne 2 — carte droite haute
  { card: 12, glove: 112 },   // ligne 3 — carte droite basse
];

function shortenLine(x1, y1, x2, y2, fromStart, fromEnd) {
  const dx  = x2 - x1;
  const dy  = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len === 0) return { x1, y1, x2, y2 };
  const ux = dx / len;
  const uy = dy / len;
  return {
    x1: x1 + ux * fromStart,
    y1: y1 + uy * fromStart,
    x2: x2 - ux * fromEnd,
    y2: y2 - uy * fromEnd,
  };
}

// ── Points d'accroche — noir (gant gauche d'origine)
const HOTSPOTS_BLACK = {
  thumb:       { px: 0.59, py: 0.56 },
  lowerModule: { px: 0.05, py: 0.60 },
  connector:   { px: 0.30, py: 0.42 },
};

// ── Points d'accroche — marron (gant droit retourné → ajustements fins)
const HOTSPOTS_BROWN = {
  thumb:       { px: 0.59, py: 0.46 },
  lowerModule: { px: 0.05, py: 0.60 },
  connector:   { px: 0.30, py: 0.44 },
};

// ── Carte d'annotation ────────────────────────────────────────────────────────
function AnnotationCard({ icon, title, description, spec, active, className = '' }) {
  return (
    <div
      className={`bg-slate-900/60 backdrop-blur-sm rounded-2xl px-6 py-5
                  border transition-all duration-300
                  ${active
                    ? 'border-electric/60 shadow-[0_0_18px_rgba(29,114,232,0.35)]'
                    : 'border-white/[0.12]'
                  } ${className}`}
    >
      <div className="flex items-start gap-4">
        {icon && (
          <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-electric/15 text-electric">
            <Icon name={icon} className="w-6 h-6" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          {title && (
            <p className="font-semibold text-white text-base leading-snug mb-2">
              {title}
            </p>
          )}
          <p className="text-white/90 text-[15px] leading-relaxed">{description}</p>
          {spec && <p className="text-slate-400 text-sm mt-2">{spec}</p>}
        </div>
      </div>
    </div>
  );
}

// ── Vue AVANT : blocs dédiés face avant ───────────────────────────────────────
const BLOCKS_AVANT = [
  {
    id: 'protection',
    icon: 'shield',
    title: 'Protection & Structure',
    text: 'Protection des doigts (cuir) — poing fermé contre l’arc électrique. Paume en cuir d’agneau. Coque en D3O pour la protection du métacarpe. Fermeture anti-tirage.',
  },
  {
    id: 'impulsion',
    icon: 'bolt',
    title: 'Système d’impulsion',
    text: 'Bouton de contact + bouton de dissuasion pour déclencher l’impulsion électrique. Électrodes : impulsion électrique. Patch de renforcement des mains. Touché tactile.',
  },
  {
    id: 'batterie',
    icon: 'star',
    title: 'Batterie & Contrôle',
    text: 'Batterie 1800 mAH / 3.7v — 200 décharges par jour. ON/OFF Carte mère de contrôle. Vibreur intégré.',
  },
];

// Positions symétriques des blocs AVANT (en % du container)
const BLOCKS_AVANT_POS = [
  { top: '32%', left: '6%', line: { x1: 22, y1: 38, x2: 42, y2: 50 } },   // gauche
  { top: '8%', right: '6%', line: { x1: 58, y1: 50, x2: 78, y2: 18 } },   // droite haut
  { bottom: '12%', right: '6%', line: { x1: 58, y1: 50, x2: 78, y2: 82 } }, // droite bas
];

// ── Labels individuels — vue ARRIÈRE (annotations style schéma technique) ────────────
const LABELS_FRONT = {
  // x1,y1 = côté texte | x2,y2 = point sur le gant (coordonnées en % du container 100x100)
  left: [
    { top: '10%', text: `Protection des doigts (cuir)\npoing fermé contre l’arc électrique`, x1: 35, y1: 14, x2: 42, y2: 14 },
    { top: '34%', text: `Paume en cuir d’agneau`,                                                   x1: 35, y1: 38, x2: 42, y2: 38 },
    { top: '50%', text: `Coque en D3O\npour la protection du métacarpe`,                           x1: 35, y1: 55, x2: 42, y2: 55 },
    { top: '63%', text: `Bouton de dissuasion pour\ndéclencher l’impulsion électrique`,          x1: 35, y1: 66, x2: 42, y2: 66 },
    { top: '76%', text: `Fermeture anti-tirage`,                                                     x1: 35, y1: 78, x2: 42, y2: 78 },
    { top: '88%', text: `Vibreur`,                                                                   x1: 35, y1: 89, x2: 42, y2: 89 },
  ],
  right: [
    { top: '6%',  text: `Touché tactile`,                                                           x1: 58, y1:  9, x2: 65, y2:  9 },
    { top: '18%', text: `Bouton de contact pour\ndéclencher l’impulsion électrique`,          x1: 58, y1: 22, x2: 65, y2: 22 },
    { top: '36%', text: `Electrodes :\nImpulsion électrique`,                                      x1: 58, y1: 40, x2: 65, y2: 40 },
    { top: '52%', text: `Patch de renforcement\nde la protection des mains`,                        x1: 58, y1: 55, x2: 65, y2: 55 },
    { top: '65%', text: `Batterie 1800 mAH / 3.7v\n( 200 décharges par jour )`,                  x1: 58, y1: 68, x2: 65, y2: 68 },
    { top: '79%', text: `ON/OFF Carte mère\nde contrôle`,                                         x1: 58, y1: 82, x2: 65, y2: 82 },
  ],
};

// ── Données annotations (vue ARRIÈRE) ─────────────────────────────────────────
const annotations = [
  {
    id: 'validation',
    icon: 'certificate',
    title: 'Qualité & Conformité',
    description: 'Conception française, certifiée CE.',
    spec: 'Validé par tests médicaux rigoureux',
  },
  {
    id: 'neutralisation',
    icon: 'bolt',
    title: 'Neutralisation Contrôlée',
    description: 'Immobilisation musculaire instantanée sans risque cardiaque.',
    spec: '25 mA pendant 2 secondes',
  },
  {
    id: 'performance',
    icon: 'star',
    title: 'Performance Maximale',
    description: "949 Volts. 98h d'autonomie.",
    spec: 'Module poids plume de 5g',
  },
];

// ── Composant principal ───────────────────────────────────────────────────────
export default function ProductShowcase() {
  const containerRef    = useRef(null);
  const gloveRef        = useRef(null);
  const leftCardRef     = useRef(null);
  const rightTopRef     = useRef(null);
  const rightBottomRef  = useRef(null);

  const [svgLines,    setSvgLines]    = useState([]);
  const [svgBox,      setSvgBox]      = useState({ w: 1000, h: 520 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeView,  setActiveView]  = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [floatOffset, setFloatOffset] = useState(0);

  // Synchronise le décalage vertical des lignes avec l'animation CSS glove-float
  // Formule identique : -7 * (1 - cos(π * t / 2)), période 4 s
  useEffect(() => {
    let rafId;
    const start = performance.now();
    const tick  = (now) => {
      const t      = (now - start) / 1000;
      const offset = -7 * (1 - Math.cos(Math.PI * t / 2));
      setFloatOffset(offset);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Calcule les coordonnées réelles des lignes depuis les positions DOM
  const computeLines = useCallback(() => {
    const HOTSPOTS = activeColor === 1 ? HOTSPOTS_BROWN : HOTSPOTS_BLACK;
    const cont = containerRef.current;
    const img  = gloveRef.current;
    const lc   = leftCardRef.current;
    const rtc  = rightTopRef.current;
    const rbc  = rightBottomRef.current;
    if (!cont || !img || !lc || !rtc || !rbc) return;

    const cRect = cont.getBoundingClientRect();

    // Coordonnées relatives au container
    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - cRect.left,
        y: r.top  - cRect.top,
        w: r.width,
        h: r.height,
      };
    };

    const imgR = rel(img);
    const lcR  = rel(lc);
    const rtcR = rel(rtc);
    const rbcR = rel(rbc);

    const hotspot = (key) => ({
      x2: imgR.x + imgR.w * HOTSPOTS[key].px,
      y2: imgR.y + imgR.h * HOTSPOTS[key].py,
    });

    const raw = [
      { x1: lcR.x + lcR.w,  y1: lcR.y  + lcR.h  / 2, ...hotspot('thumb') },
      { x1: rtcR.x,         y1: rtcR.y + rtcR.h / 2, ...hotspot('lowerModule') },
      { x1: rbcR.x,         y1: rbcR.y + rbcR.h / 2, ...hotspot('connector') },
    ];
    setSvgLines(
      raw.map((l, i) =>
        shortenLine(l.x1, l.y1, l.x2, l.y2, LINE_CONFIG[i].card, LINE_CONFIG[i].glove)
      )
    );

    setSvgBox({ w: cRect.width, h: cRect.height });
  }, [activeColor]);

  // Recalcule les lignes quand la couleur change
  useEffect(() => { computeLines(); }, [activeColor, computeLines]);

  // Réinitialise le survol quand on passe en vue ARRIÈRE (cartes masquées)
  useEffect(() => {
    if (activeView === 0) setHoveredCard(null);
  }, [activeView]);

  useEffect(() => {
    const cont = containerRef.current;
    const img = gloveRef.current;
    if (!cont || !img) return;

    // Double rAF : attendre que le layout soit stabilisé (écrans 4K, etc.)
    const scheduleRecalc = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(computeLines);
      });
    };

    const onLoad = scheduleRecalc;
    if (img.complete) {
      scheduleRecalc();
    } else {
      img.addEventListener('load', onLoad);
    }

    // Recalcul différé au montage (layout peut se stabiliser après plusieurs frames)
    const t = setTimeout(scheduleRecalc, 150);

    const ro = new ResizeObserver(scheduleRecalc);
    ro.observe(cont);

    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) scheduleRecalc(); },
      { rootMargin: '50px', threshold: 0.1 }
    );
    io.observe(cont);

    window.addEventListener('resize', scheduleRecalc);

    return () => {
      clearTimeout(t);
      img.removeEventListener('load', onLoad);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('resize', scheduleRecalc);
    };
  }, [computeLines]);

  return (
    <section
      id="about"
      className="bg-hero relative overflow-hidden"
      aria-label="E-Stunglove — présentation produit"
    >
      {/* Halo bleu haut-gauche */}
      <div
        className="absolute inset-0 bg-glow-left pointer-events-none"
        aria-hidden="true"
      />

      <div className="section-container relative">

        {/* ── Titre ────────────────────────────────────────────────────────── */}
        <h2
          className="font-ethnocentric uppercase text-white
                     tracking-[0.15em] text-4xl md:text-5xl
                     pt-14 md:pt-16 pb-5 md:pb-6"
        >
          E-STUNGLOVE
        </h2>

        {/* ── Sélecteur couleur — sous le titre ────────────────────────────── */}
        <div className="flex flex-col items-start gap-2 pb-5 md:pb-6">
          <span className="text-xs text-white/50 tracking-[0.22em] uppercase select-none font-medium">
            Couleur
          </span>
          <div
            role="radiogroup"
            aria-label="Choisir une couleur"
            className="flex items-center gap-3"
          >
            {COLORS.map((color, ci) => {
              const selected = activeColor === ci;
              return (
                <button
                  key={color.id}
                  role="radio"
                  aria-checked={selected}
                  aria-label={`Couleur ${color.label}`}
                  onClick={() => setActiveColor(ci)}
                  className="flex flex-col items-center gap-2 select-none
                             focus-visible:outline-none group"
                >
                  {/* Vignette image */}
                  <div
                    className={`w-20 h-24 rounded-xl overflow-hidden
                                transition-all duration-300
                                ${selected
                                  ? `ring-2 ${color.ring} scale-[1.04]`
                                  : 'ring-1 ring-white/[0.10] opacity-50 group-hover:opacity-80 group-hover:scale-[1.03]'
                                }`}
                    style={selected ? { boxShadow: `0 0 18px ${color.glow}` } : undefined}
                  >
                    <img
                      src={color.thumb ?? VIEWS[0].images[color.id]}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-cover object-center"
                      draggable="false"
                    />
                  </div>
                  {/* Label sous la vignette */}
                  <span
                    className={`text-[10px] font-bold tracking-[0.18em] transition-colors duration-300
                                ${selected ? color.labelColor : 'text-white/35 group-hover:text-white/65'}`}
                  >
                    {color.label.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Layout desktop : illustration annotée ────────────────────────── */}
        <div
          ref={containerRef}
          className="hidden min-[935px]:block relative h-[520px] lg:h-[560px]"
        >
          {/* Images du gant — crossfade vue × couleur */}
          <div className="absolute inset-0 flex items-center justify-center">
            {VIEWS.map((view, vi) =>
              COLORS.map((color, ci) => (
                <div
                  key={`${view.id}-${color.id}`}
                  className="absolute h-full max-h-[480px] flex items-center
                             transition-opacity duration-500"
                  style={{
                    opacity:   activeView === vi && activeColor === ci ? 1 : 0,
                    marginTop: vi === 1 ? (ci === 1 ? '-1cm' : '-3cm') : undefined,
                  }}
                >
                  <img
                    ref={vi === 0 && ci === 0 ? gloveRef : undefined}
                    src={view.images[color.id]}
                    alt={`E-Stunglove — ${view.label} ${color.label}`}
                    className="h-full max-h-[480px] w-auto object-contain select-none glove-float"
                    draggable="false"
                  />
                </div>
              ))
            )}
          </div>

          {/* Lignes SVG + cartes — masqués en vue arrière */}
          <svg
            className={`absolute inset-0 w-full h-full pointer-events-none z-10
                        transition-opacity duration-500 ${activeView === 1 ? 'opacity-100' : 'opacity-0'}`}
            viewBox={`0 0 ${svgBox.w} ${svgBox.h}`}
            aria-hidden="true"
          >
            <defs>
              {/* Halo électrique */}
              <filter id="electric-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {svgLines.map((line, i) => {
              const active  = hoveredCard === i;
              const gx2 = line.x2;
              const gy2 = line.y2 + floatOffset;
              const baseDx  = line.x2 - line.x1;
              const baseDy  = line.y2 - line.y1;
              const baseLen = Math.sqrt(baseDx * baseDx + baseDy * baseDy);
              const dash    = 32;
              const speed   = 200;
              const dur     = `${((baseLen + dash * 2) / speed).toFixed(3)}s`;
              // Décalage de départ pour désynchroniser les 3 lignes
              const begin   = `${(i * 0.6).toFixed(1)}s`;
              return (
                <Fragment key={i}>
                  {/* Ligne de base */}
                  <line
                    x1={line.x1} y1={line.y1}
                    x2={gx2} y2={gy2}
                    stroke="white"
                    strokeOpacity={active ? 0.15 : 0.22}
                    strokeWidth="1"
                  />

                  {/* Halo diffus permanent — plus intense au survol */}
                  <line
                    x1={line.x1} y1={line.y1}
                    x2={gx2} y2={gy2}
                    stroke="#1D72E8"
                    strokeOpacity={active ? 0.35 : 0.12}
                    strokeWidth={active ? 5 : 3}
                    filter="url(#electric-glow)"
                    style={{ transition: 'stroke-opacity 0.3s, stroke-width 0.3s' }}
                  />

                  {/* Segment voyageur — halo bleu — toujours actif */}
                  <line
                    x1={line.x1} y1={line.y1}
                    x2={gx2} y2={gy2}
                    stroke="#1D72E8"
                    strokeOpacity={active ? 0.85 : 0.45}
                    strokeWidth={active ? 4 : 2.5}
                    strokeDasharray={`${dash} ${baseLen + dash}`}
                    filter="url(#electric-glow)"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from={dash}
                      to={-(baseLen + dash)}
                      dur={dur}
                      begin={begin}
                      repeatCount="indefinite"
                    />
                  </line>

                  {/* Noyau blanc brillant — toujours actif */}
                  <line
                    x1={line.x1} y1={line.y1}
                    x2={gx2} y2={gy2}
                    stroke="#dbeeff"
                    strokeOpacity={active ? 1 : 0.6}
                    strokeWidth={active ? 1.5 : 1}
                    strokeDasharray={`${dash} ${baseLen + dash}`}
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from={dash}
                      to={-(baseLen + dash)}
                      dur={dur}
                      begin={begin}
                      repeatCount="indefinite"
                    />
                  </line>
                </Fragment>
              );
            })}
          </svg>

          {/* Cartes — masquées en vue avant — z-20 pour être au-dessus des lignes SVG ─ */}
          <div className={`absolute inset-0 z-20 transition-opacity duration-500 pointer-events-none
                          ${activeView === 1 ? 'opacity-100' : 'opacity-0'}`}>
          <div
            className="absolute inset-0 pointer-events-auto"
            onMouseLeave={() => setHoveredCard(null)}
          >

            {/* Carte gauche */}
            <div
              ref={leftCardRef}
              className="absolute top-[28%] left-[10%] lg:left-[14%] w-[260px] lg:w-[290px] cursor-default"
              onMouseEnter={() => setHoveredCard(0)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <AnnotationCard
                icon={annotations[0].icon}
                title={annotations[0].title}
                description={annotations[0].description}
                spec={annotations[0].spec}
                active={hoveredCard === 0}
              />
            </div>

            {/* Carte droite — haute */}
            <div
              ref={rightTopRef}
              className="absolute top-[3%] right-[10%] lg:right-[14%] w-[280px] lg:w-[310px] cursor-default"
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <AnnotationCard
                icon={annotations[1].icon}
                title={annotations[1].title}
                description={annotations[1].description}
                spec={annotations[1].spec}
                active={hoveredCard === 1}
              />
            </div>

            {/* Carte droite — basse */}
            <div
              ref={rightBottomRef}
              className="absolute bottom-[8%] right-[10%] lg:right-[14%] w-[280px] lg:w-[310px] cursor-default"
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <AnnotationCard
                icon={annotations[2].icon}
                title={annotations[2].title}
                description={annotations[2].description}
                spec={annotations[2].spec}
                active={hoveredCard === 2}
              />
            </div>
          </div>
          </div>

          {/* ── Vue ARRIÈRE : blocs dédiés face arrière ────────────────────────── */}
          {activeView === 0 && (
            <div className="absolute inset-0 z-20 pointer-events-none select-none">

              {/* SVG lignes vers le gant */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {[...LABELS_FRONT.left, ...LABELS_FRONT.right].map((label, i) => (
                  <line
                    key={i}
                    x1={label.x1} y1={label.y1}
                    x2={label.x2} y2={label.y2}
                    stroke="white"
                    strokeOpacity="0.55"
                    strokeWidth="0.3"
                  />
                ))}
              </svg>

              {/* Labels côté gauche */}
              {LABELS_FRONT.left.map((label, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{ top: label.top, left: '1%', width: '33%' }}
                >
                  <span className="block text-white text-[11px] font-semibold leading-snug text-right whitespace-pre-line">
                    {label.text}
                  </span>
                </div>
              ))}

              {/* Labels côté droit */}
              {LABELS_FRONT.right.map((label, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{ top: label.top, right: '1%', width: '33%' }}
                >
                  <span className="block text-white text-[11px] font-semibold leading-snug whitespace-pre-line">
                    {label.text}
                  </span>
                </div>
              ))}

            </div>
          )}
        </div>

        {/* ── Toggle AVANT / ARRIÈRE — sous le gant (desktop) ──────────────── */}
        <div className="hidden min-[935px]:flex justify-center pt-4 pb-2">
          <div className="flex items-center gap-1
                          bg-slate-900/70 backdrop-blur-md
                          border border-white/[0.10] rounded-full
                          px-1.5 py-1.5">
            {VIEWS.map((view, vi) => (
              <button
                key={view.id}
                onClick={() => setActiveView(vi)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-widest
                            transition-all duration-300 select-none
                            ${activeView === vi
                              ? 'bg-electric text-white shadow-[0_0_12px_rgba(29,114,232,0.5)]'
                              : 'text-white/50 hover:text-white/80'
                            }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Layout mobile : empilé ────────────────────────────────────────── */}
        <div className="min-[935px]:hidden flex flex-col items-center gap-5 pb-12">
          {/* Image + sélecteur de vue mobile */}
          <div className="relative w-full max-w-[260px]">
            {VIEWS.map((view, vi) =>
              COLORS.map((color, ci) => (
                <img
                  key={`${view.id}-${color.id}`}
                  src={view.images[color.id]}
                  alt={`E-Stunglove — ${view.label} ${color.label}`}
                  className={`w-full object-contain select-none glove-float transition-opacity duration-500
                              ${vi > 0 || ci > 0 ? 'absolute inset-0 top-0' : ''}`}
                  style={{ opacity: activeView === vi && activeColor === ci ? 1 : 0 }}
                  draggable="false"
                />
              ))
            )}
            <div className="mt-4 flex justify-center gap-1
                            bg-slate-900/70 backdrop-blur-md rounded-full
                            border border-white/[0.10] px-1.5 py-1.5 mx-auto w-fit">
              {VIEWS.map((view, vi) => (
                <button
                  key={view.id}
                  onClick={() => setActiveView(vi)}
                  className={`px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-widest
                              transition-all duration-300
                              ${activeView === vi
                                ? 'bg-electric text-white shadow-[0_0_12px_rgba(29,114,232,0.5)]'
                                : 'text-white/50 hover:text-white/80'
                              }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full max-w-[320px] flex flex-col gap-6">
            {activeView === 0
              ? BLOCKS_AVANT.map((block) => (
                  <div
                    key={block.id}
                    className="bg-slate-900/60 backdrop-blur-sm rounded-2xl px-5 py-4
                               border border-white/[0.12]
                               transition-all duration-300
                               hover:border-electric/50 hover:shadow-[0_0_16px_rgba(29,114,232,0.25)]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 w-9 h-9 rounded-xl
                                      flex items-center justify-center
                                      bg-electric/15 text-electric">
                        <Icon name={block.icon} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="font-semibold text-white text-[15px] leading-snug tracking-tight">
                          {block.title}
                        </p>
                        <p className="text-white/85 text-sm leading-snug">
                          {block.text}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              : annotations.map((a) => (
                  <AnnotationCard
                    key={a.id}
                    icon={a.icon}
                    title={a.title}
                    description={a.description}
                    spec={a.spec}
                    className="w-full"
                  />
                ))
            }
          </div>
        </div>

        {/* Bordure basse */}
        <div className="border-t border-white/[0.12]" />

      </div>
    </section>
  );
}
