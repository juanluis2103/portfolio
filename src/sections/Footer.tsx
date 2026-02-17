import { Heart, Code2, Linkedin, Github, ArrowUp } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const currentYear = new Date().getFullYear();

export function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    { href: '#inicio', label: t.nav.home },
    { href: '#sobre-mi', label: t.nav.about },
    { href: '#tecnologias', label: t.nav.technologies },
    { href: '#proyectos', label: t.nav.projects },
    { href: '#logros', label: t.nav.achievements },
    { href: '#contacto', label: t.nav.contact },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn',
      ariaLabel: t.a11y.linkedinProfile,
    },
    {
      icon: Github,
      href: 'https://github.com',
      label: 'GitHub',
      ariaLabel: t.a11y.githubProfile,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer 
      className="relative border-t border-border/50 bg-navy-light/50"
      role="contentinfo"
    >
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-glow hover:bg-blue-500 transition-colors"
        aria-label={t.footer.scrollTop}
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a 
              href="#inicio" 
              onClick={(e) => handleNavClick(e, '#inicio')}
              className="flex items-center gap-2 mb-4"
              aria-label="Juan Luis Sierra - Inicio"
            >
              <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                JS
              </span>
              <span className="font-semibold text-foreground text-lg">
                Juan Luis Sierra
              </span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-md">
              {t.footer.description}
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label, ariaLabel }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={ariaLabel}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{t.footer.quickLinks}</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {footerLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={(e) => handleNavClick(e, href)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{t.footer.contact}</h3>
            <ul className="space-y-2">
              <li>
                <a 
                  href="mailto:juanluissierra0321@gmail.com"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  juanluissierra0321@gmail.com
                </a>
              </li>
              <li className="text-muted-foreground">
                {t.contact.availability}
              </li>
              <li className="text-muted-foreground">
                Full-time / Freelance
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {currentYear} Juan Luis Sierra. {t.footer.rights}
          </p>
          
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            {t.footer.madeWith} <Heart className="w-4 h-4 text-red-400" aria-hidden="true" /> & <Code2 className="w-4 h-4 text-blue-400" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
