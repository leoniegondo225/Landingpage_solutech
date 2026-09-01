import NewsletterForm from "@/components/forms/NewsletterForm";
import Icon, { type IconName } from "@/components/ui/Icon";

const platformLinks = [
  { label: "Tous les cours", href: "#courses" },
  { label: "Formateurs", href: "#instructors" },
  { label: "Avis étudiants", href: "#testimonials" },
  { label: "Questions fréquentes", href: "#faq" },
];

const supportLinks = [
  { label: "Centre d'aide", href: "#faq" },
  { label: "Contactez-nous", href: "#footer" },
  { label: "FAQ", href: "#faq" },
];

const socialLinks: { label: string; icon: IconName; href: string }[] = [
  { label: "Site web", icon: "globe", href: "#" },
  { label: "Réseaux sociaux", icon: "share", href: "#" },
  { label: "E-mail", icon: "mail", href: "#" },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-gradient-hero text-white w-full pt-16 pb-10 scroll-mt-24"
    >
      <div className="absolute inset-0 bg-grid-light" />
      <div
        className="absolute rounded-full pointer-events-none animate-float-slow"
        style={{
          width: 380,
          height: 380,
          top: -160,
          left: -120,
          background: "radial-gradient(circle, #3b82f6, transparent 70%)",
          opacity: 0.25,
        }}
      />
      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h2 className="font-display text-2xl font-extrabold mb-6 flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow text-sm">
                S
              </span>
              Solutech<span className="gradient-text">.</span>
            </h2>
            <p className="text-sm text-blue-100/70 mb-6">
              Plateforme de formation professionnelle. Une école qui accompagne
              ses apprenants vers de nouvelles compétences.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full glass-dark flex items-center justify-center hover:bg-white/20 transition-all"
                >
                  <Icon name={social.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-wider text-blue-100/50 mb-6 font-semibold">
              Plateforme
            </h4>
            <ul className="space-y-4">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-sm text-blue-50/80 hover:text-white transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-wider text-blue-100/50 mb-6 font-semibold">
              Support
            </h4>
            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-sm text-blue-50/80 hover:text-white transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-wider text-blue-100/50 mb-6 font-semibold">
              Newsletter
            </h4>
            <p className="text-sm text-blue-100/70 mb-4">
              Recevez les nouveaux cours et offres exclusives.
            </p>
            <NewsletterForm />
          </div>
        </div>
        <div className="pt-8 border-t border-white/15 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] uppercase tracking-wider text-blue-100/40">
            © {new Date().getFullYear()} Solutech E-Learning
          </p>
          <div className="flex gap-8">
            <a
              className="text-[11px] uppercase tracking-wider text-blue-100/40 hover:text-white transition-colors"
              href="#"
            >
              Confidentialité
            </a>
            <a
              className="text-[11px] uppercase tracking-wider text-blue-100/40 hover:text-white transition-colors"
              href="#"
            >
              Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
