import Icon from '../ui/Icon';
import Divider from '../ui/Divider';

const footerLinks = {
  Produit: ['Fonctionnalités', 'Spécifications', 'Certifications', 'Tarifs'],
  Entreprise: ['À propos', 'Blog', 'Partenaires', 'Contact'],
  Support: ['Documentation', 'FAQ', 'Service après-vente', 'Garantie'],
};

const certifications = ['EN 60903', 'IEC 60903', 'CE', 'ISO 9001'];

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-100/70">
      <div className="section-container pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <a href="#" className="flex items-center gap-2 font-display font-bold text-xl text-white w-fit">
              <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Icon name="bolt" className="w-5 h-5 text-white" />
              </span>
              <span>NetForce</span>
              <span className="text-accent">Pro</span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              Le gant de sécurité électrique de référence pour les professionnels de l'électricité haute tension.
            </p>
            <div className="flex gap-3">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="text-xs border border-neutral-100/20 rounded-full px-2 py-0.5 text-neutral-100/60"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                {category}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Divider className="border-neutral-100/10 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-100/40">
          <p>© {new Date().getFullYear()} NetForce Pro. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
