export default function Quote() {
  return (
    <section
      id="quote"
      className="bg-hero relative"
      aria-label="Citation CEO"
    >
      <div className="section-container">

        {/* ── Bordure haute ─────────────────────────────────────────────────── */}
        <div className="border-t border-white/[0.12]" />

        {/* ── Contenu centré ────────────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center py-20 md:py-28 gap-8">

          {/* Citation */}
          <blockquote className="max-w-[640px] text-white text-lg md:text-xl leading-relaxed font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore
            magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat.
          </blockquote>

          {/* Attribution */}
          <div className="flex flex-col items-center gap-1">
            <span className="text-white font-semibold text-[15px]">
              Laurent Mollinari
            </span>
            <span className="text-white/50 text-sm">
              CEO de Net Force
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
