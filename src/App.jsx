import './styles/index.css';

// ─── Layout ──────────────────────────────────────────────────────────────────
import Navbar from './components/layout/Navbar';
// import Footer from './components/layout/Footer';

// ─── Sections ────────────────────────────────────────────────────────────────
import Hero            from './components/sections/Hero';
import Pillars         from './components/sections/Pillars';
import ProductShowcase   from './components/sections/ProductShowcase';
import ProblemStatement  from './components/sections/ProblemStatement';
import Quote             from './components/sections/Quote';
// import TrustBar     from './components/sections/TrustBar';
// import Features     from './components/sections/Features';
// import HowItWorks   from './components/sections/HowItWorks';
// import Specs        from './components/sections/Specs';
// import Testimonials from './components/sections/Testimonials';
// import FAQ          from './components/sections/FAQ';
// import CTA          from './components/sections/CTA';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-neutral-900 bg-[#07101D]">

      {/* ── Navigation fixe flottante ────────────────────────────────────────── */}
      <Navbar />

      <main className="flex-1">

        {/* ── Hero : fond sombre, titre MAÎTRISEZ / L'IMPACT, gant ──────────── */}
        <Hero />

        {/* ── Pillars : Efficacité / Sécurité / Expertise ───────────────────── */}
        <Pillars />

        {/* ── ProductShowcase : E-Stunglove annoté ──────────────────────────── */}
        <ProductShowcase />

        {/* ── ProblemStatement : L'usage de la force… ───────────────────────── */}
        <ProblemStatement />

        {/* ── Quote : citation CEO ──────────────────────────────────────────── */}
        <Quote />

        {/* ── TrustBar : logos certifications (EN 60903, IEC, CE) ──────────── */}
        {/* <TrustBar /> */}

        {/* ── Features : 6 cards — isolation, résistance, ergonomie… ──────── */}
        {/* <Features /> */}

        {/* ── HowItWorks : 3 étapes numérotées ──────────────────────────────── */}
        {/* <HowItWorks /> */}

        {/* ── Specs : fiche technique — kV, températures, tailles ──────────── */}
        {/* <Specs /> */}

        {/* ── Testimonials : avis clients (électriciens, chefs chantier) ────── */}
        {/* <Testimonials /> */}

        {/* ── FAQ : accordéon questions fréquentes ──────────────────────────── */}
        {/* <FAQ /> */}

        {/* ── CTA : bannière finale + formulaire ou bouton devis ────────────── */}
        {/* <CTA /> */}

      </main>

      {/* ── Pied de page ──────────────────────────────────────────────────────── */}
      {/* <Footer /> */}

    </div>
  );
}
