export default function ProblemStatement() {
  return (
    <section
      id="problem-statement"
      className="bg-hero relative"
      aria-label="Problématique"
    >
      <div className="section-container">

        {/* ── Label de section + ligne ─────────────────────────────────────── */}
        <div className="flex items-center gap-4 pt-[calc(1.5rem+1cm)] pb-14 md:pb-16">
          <span className="text-[10px] text-white/50 tracking-[0.25em] uppercase shrink-0 select-none">
            ABOUT
          </span>
          <div className="flex-1 h-px bg-white/15" />
        </div>

        {/* ── Contenu principal ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 min-[935px]:grid-cols-[45%_1fr] gap-10 lg:gap-16 pb-16 md:pb-20">

          {/* Colonne gauche : titre + texte */}
          <div className="flex flex-col gap-7 md:gap-8">
            <h2
              className="font-ethnocentric uppercase text-white leading-tight
                         text-[2.6rem] sm:text-5xl md:text-[3.25rem] lg:text-[3.6rem]"
            >
              L&apos;usage de la force
              ne devrait plus être
              un dilemme.
            </h2>

            <div className="flex flex-col gap-4">
              <p className="text-white/75 text-sm leading-relaxed">
                En situation de haute tension, le passage entre le contrôle
                physique et l&apos;arme létale est trop réduit.
              </p>
              <p className="text-white/75 text-sm leading-relaxed">
                Les forces de l&apos;ordre et les agents de sécurité ont besoin
                d&apos;une solution intermédiaire qui garantit leur sécurité tout
                en minimisant les risques de dommages irréversibles.
              </p>
            </div>
          </div>

          {/* Colonne droite : vidéo teaser */}
          <div className="relative w-full aspect-video rounded-sm overflow-hidden bg-neutral-900">
            <video
              src="/images/teaser_glove.mp4"
              className="w-full h-full object-cover"
              playsInline
              muted
              loop
              autoPlay
            />
          </div>

        </div>

        {/* ── Bordure basse ─────────────────────────────────────────────────── */}
        <div className="border-t border-white/[0.12]" />

      </div>
    </section>
  );
}
