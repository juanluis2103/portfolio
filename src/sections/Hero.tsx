import { useEffect, useState } from 'react';
import { ChevronDown, Code2, Database, Cloud, Sparkles } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/i18n/LanguageContext';

export function Hero() {
  const { t } = useLanguage();
  const [isLoaded, setIsLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const techStack = [
    { icon: Code2, label: 'Frontend', color: 'text-blue-400' },
    { icon: Database, label: 'Backend', color: 'text-green-400' },
    { icon: Cloud, label: 'Cloud', color: 'text-purple-400' },
    { icon: Sparkles, label: 'IA', color: 'text-orange-400' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (href: string) => {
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
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      
      {/* Gradient Orbs */}
      <div 
        className={`gradient-orb w-96 h-96 bg-blue-500 -top-48 -left-48 ${
          !prefersReducedMotion ? 'animate-pulse-slow' : ''
        }`} 
        aria-hidden="true" 
      />
      <div 
        className={`gradient-orb w-96 h-96 bg-purple-500 -bottom-48 -right-48 ${
          !prefersReducedMotion ? 'animate-pulse-slow' : ''
        }`} 
        style={{ animationDelay: '2s' }}
        aria-hidden="true" 
      />
      <div 
        className={`gradient-orb w-64 h-64 bg-green-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
          !prefersReducedMotion ? 'animate-pulse-slow' : ''
        }`} 
        style={{ animationDelay: '1s' }}
        aria-hidden="true" 
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div 
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border/50 mb-8 transition-all duration-700 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
          <span className="text-sm text-muted-foreground">{t.hero.badge}</span>
        </div>

        {/* Main Title */}
        <h1 
          id="hero-title"
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 transition-all duration-700 delay-100 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="block text-foreground mb-2">{t.hero.greeting}</span>
          <span className="block text-gradient">Juan Luis Sierra</span>
        </h1>

        {/* Subtitle */}
        <p 
          className={`text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-8 max-w-3xl mx-auto transition-all duration-700 delay-200 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {t.hero.role}{' '}
          <span className="text-blue-400 font-medium">Angular</span> &{' '}
          <span className="text-cyan-400 font-medium">React</span>
        </p>

        {/* Description */}
        <p 
          className={`text-base sm:text-lg text-muted-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {t.hero.description}
        </p>

        {/* Tech Stack Icons */}
        <div 
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {techStack.map(({ icon: Icon, label, color }, index) => (
            <div
              key={label}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 ${
                !prefersReducedMotion ? 'animate-fade-in' : ''
              }`}
              style={{ animationDelay: `${500 + index * 100}ms` }}
            >
              <Icon className={`w-5 h-5 ${color}`} aria-hidden="true" />
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div 
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-700 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            onClick={() => scrollToSection('#proyectos')}
            className="btn-primary w-full sm:w-auto"
          >
            {t.hero.ctaProjects}
          </button>
          <button
            onClick={() => scrollToSection('#contacto')}
            className="btn-outline w-full sm:w-auto"
          >
            {t.hero.ctaContact}
          </button>
        </div>

        {/* Stats */}
        <div 
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto transition-all duration-700 delay-600 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {[
            { value: '2+', label: t.hero.stats.angular },
            { value: '1+', label: t.hero.stats.react },
            { value: '10+', label: t.hero.stats.projects },
            { value: '5+', label: t.hero.stats.technologies },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">{value}</div>
              <div className="text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection('#sobre-mi')}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-all duration-300 ${
          !prefersReducedMotion ? 'animate-bounce' : ''
        } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        aria-label="Desplazarse hacia abajo"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
