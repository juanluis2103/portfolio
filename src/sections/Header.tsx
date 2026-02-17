import { useState, useEffect } from 'react';
import { Menu, X, Linkedin, Github } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { LanguageToggle } from '@/components/LanguageToggle';

export function Header() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const navLinks = [
    { href: '#inicio', label: t.nav.home },
    { href: '#sobre-mi', label: t.nav.about },
    { href: '#tecnologias', label: t.nav.technologies },
    { href: '#proyectos', label: t.nav.projects },
    { href: '#logros', label: t.nav.achievements },
    { href: '#contacto', label: t.nav.contact },
  ];

  const socialLinks = [
    { 
      href: 'https://linkedin.com', 
      label: 'LinkedIn',
      icon: Linkedin,
      ariaLabel: t.a11y.linkedinProfile
    },
    { 
      href: 'https://github.com', 
      label: 'GitHub',
      icon: Github,
      ariaLabel: t.a11y.githubProfile
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-100px 0px -50% 0px' }
    );

    navLinks.forEach(({ href }) => {
      const element = document.querySelector(href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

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
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Skip Link para accesibilidad */}
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-navy/90 backdrop-blur-xl border-b border-border/50 shadow-lg'
            : 'bg-transparent'
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a 
              href="#inicio" 
              onClick={(e) => handleNavClick(e, '#inicio')}
              className="flex items-center gap-2 group"
              aria-label="Juan Luis Sierra - Inicio"
            >
              <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110">
                JS
              </span>
              <span className="hidden sm:block font-semibold text-foreground group-hover:text-blue-400 transition-colors">
                Juan Luis Sierra
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Navegación principal">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`nav-link px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeSection === href.slice(1)
                      ? 'text-foreground bg-secondary/50'
                      : ''
                  }`}
                  aria-current={activeSection === href.slice(1) ? 'page' : undefined}
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Right Side - Social + Language Toggle */}
            <div className="hidden md:flex items-center gap-2">
              {socialLinks.map(({ href, icon: Icon, ariaLabel }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={ariaLabel}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
              <div className="w-px h-6 bg-border/50 mx-1" aria-hidden="true" />
              <LanguageToggle />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-foreground hover:bg-secondary transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
          aria-hidden={!isMobileMenuOpen}
        >
          <nav 
            className="bg-navy/95 backdrop-blur-xl border-t border-border/50 px-4 py-4 space-y-1"
            role="navigation"
            aria-label="Navegación móvil"
          >
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className={`block px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeSection === href.slice(1)
                    ? 'text-foreground bg-secondary/50 font-medium'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/30'
                }`}
                aria-current={activeSection === href.slice(1) ? 'page' : undefined}
              >
                {label}
              </a>
            ))}
            
            {/* Social Links + Language Toggle - Mobile */}
            <div className="flex items-center justify-between pt-4 mt-4 border-t border-border/50">
              <div className="flex items-center gap-3">
                {socialLinks.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 text-foreground hover:bg-secondary transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
              <LanguageToggle />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
