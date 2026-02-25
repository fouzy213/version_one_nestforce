import heroBg from '../../assets/hero-bg.png';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col relative overflow-hidden"
      aria-label="Section principale"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        backgroundColor: '#07101D',
      }}
    >
      {/* Overlay semi-transparent pour lisibilité du contenu */}
      <div className="absolute inset-0 bg-[#07101D]/60 pointer-events-none" aria-hidden="true" />

      {/* Contenu centré */}
      <div className="flex-1 flex flex-col items-center justify-start pt-32 pb-16 relative z-10 text-center px-4">

        {/* Titre principal */}
        <h1 className="font-ethnocentric uppercase leading-none mb-6">
          <span className="block text-white text-6xl sm:text-7xl lg:text-8xl xl:text-9xl">
            MAÎTRISEZ
          </span>
          <span
            className="block text-electric italic text-6xl sm:text-7xl lg:text-8xl xl:text-9xl"
            style={{ animation: 'impact-glow 2.8s ease-in-out infinite' }}
          >
            L&apos;IMPACT
          </span>
        </h1>

        {/* Description */}
        <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-2xl mb-10">
          Découvrez l&apos;E-Stunglove : le premier gant à impulsion électrique
          conçu pour une neutralisation non-létale immédiate et sécurisée.
        </p>

        {/* Boutons CTA */}
        <div className="flex flex-col sm:flex-row gap-32 mt-32">
          <a href="#features" className="btn-hero">
            Découvrir l&apos;E-Stunglove
          </a>
          <a href="#cta" className="btn-hero">
            Devenir Distributeur
          </a>
        </div>

      </div>
    </section>
  );
}
