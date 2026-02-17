import { useScrollAnimation, useReducedMotion } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/i18n/LanguageContext';
import { User, MapPin, Calendar, Mail } from 'lucide-react';

export function About() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const prefersReducedMotion = useReducedMotion();

  const personalInfo = [
    { icon: MapPin, label: t.about.personalInfo.location, value: 'Tu ubicación' },
    { icon: Calendar, label: t.about.personalInfo.experience, value: '2+ años' },
    { icon: Mail, label: t.about.personalInfo.email, value: 'juanluissierra0321@gmail.com' },
  ];

  return (
    <section
      id="sobre-mi"
      ref={ref}
      className="section relative overflow-hidden"
      aria-labelledby="about-title"
    >
      {/* Background gradient */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Image/Visual */}
          <div 
            className={`relative transition-all duration-700 ${
              isVisible && !prefersReducedMotion
                ? 'opacity-100 translate-x-0'
                : isVisible
                ? 'opacity-100'
                : 'opacity-0 -translate-x-8'
            }`}
          >
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-blue-500/30 rounded-lg" aria-hidden="true" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-green-500/30 rounded-lg" aria-hidden="true" />
            
            {/* Main content card */}
            <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{t.nav.about}</h3>
                  <p className="text-muted-foreground">{t.about.badge}</p>
                </div>
              </div>

              {/* Personal Info */}
              <div className="space-y-4">
                {personalInfo.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-400" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{label}</p>
                      <p className="text-foreground font-medium">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative code snippet */}
              <div className="mt-6 p-4 rounded-lg bg-navy-light/50 border border-border/30 font-mono text-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" aria-hidden="true" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" aria-hidden="true" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" aria-hidden="true" />
                </div>
                <code className="text-green-400">const</code>
                <code className="text-blue-400"> developer</code>
                <code className="text-foreground"> = {'{'}</code>
                <br />
                <code className="text-purple-400 ml-4">name:</code>
                <code className="text-orange-400"> "Juan Luis"</code>
                <code className="text-foreground">,</code>
                <br />
                <code className="text-purple-400 ml-4">passion:</code>
                <code className="text-orange-400"> "{t.about.gradientText}"</code>
                <code className="text-foreground">,</code>
                <br />
                <code className="text-purple-400 ml-4">goal:</code>
                <code className="text-orange-400"> "Impact with code"</code>
                <br />
                <code className="text-foreground">{'}'}</code>
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible && !prefersReducedMotion
                ? 'opacity-100 translate-x-0'
                : isVisible
                ? 'opacity-100'
                : 'opacity-0 translate-x-8'
            }`}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4">
              {t.about.badge}
            </span>
            
            <h2 
              id="about-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
            >
              {t.about.title}{' '}
              <span className="text-gradient">{t.about.gradientText}</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>{t.about.bio1}</p>
              <p>{t.about.bio2}</p>
              <p>{t.about.bio3}</p>
            </div>

            {/* Skills preview */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {t.about.skillsTitle}
              </h3>
              <div className="flex flex-wrap gap-2">
                {t.about.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full bg-secondary/50 border border-border/50 text-sm text-foreground hover:border-primary/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
