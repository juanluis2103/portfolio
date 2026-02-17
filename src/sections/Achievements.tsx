import { useScrollAnimation, useReducedMotion } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/i18n/LanguageContext';
import { Award, Trophy, Star, GraduationCap, BadgeCheck, Medal } from 'lucide-react';

export function Achievements() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const prefersReducedMotion = useReducedMotion();

  const certifications = [
    {
      id: 1,
      title: t.achievements.certifications.googleAI.title,
      issuer: 'Google',
      date: '2024',
      description: t.achievements.certifications.googleAI.description,
      icon: Award,
      color: 'from-blue-500 to-cyan-500',
      featured: true,
    },
    {
      id: 2,
      title: t.achievements.certifications.masterJS.title,
      issuer: 'Certification Platform',
      date: '2024',
      description: t.achievements.certifications.masterJS.description,
      icon: Trophy,
      color: 'from-purple-500 to-pink-500',
      featured: true,
    },
  ];

  const achievements = [
    {
      id: 1,
      title: t.achievements.highlights.achievement1.title,
      description: t.achievements.highlights.achievement1.description,
      icon: Star,
    },
    {
      id: 2,
      title: t.achievements.highlights.achievement2.title,
      description: t.achievements.highlights.achievement2.description,
      icon: Medal,
    },
    {
      id: 3,
      title: t.achievements.highlights.achievement3.title,
      description: t.achievements.highlights.achievement3.description,
      icon: BadgeCheck,
    },
  ];

  const education = [
    {
      id: 1,
      title: t.achievements.education.degree,
      institution: t.achievements.education.institution,
      period: t.achievements.education.period,
      description: t.achievements.education.description,
    },
  ];

  return (
    <section
      id="logros"
      ref={ref}
      className="section relative overflow-hidden"
      aria-labelledby="achievements-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${
            isVisible && !prefersReducedMotion
              ? 'opacity-100 translate-y-0'
              : isVisible
              ? 'opacity-100'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-400 text-sm font-medium mb-4">
            {t.achievements.badge}
          </span>
          <h2 
            id="achievements-title"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            {t.achievements.title}{' '}
            <span className="text-gradient">{t.achievements.gradientText}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {t.achievements.description}
          </p>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-400" aria-hidden="true" />
            {t.achievements.certifications.title}
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <article
                key={cert.id}
                className={`group card-glass p-6 card-hover transition-all duration-700 ${
                  isVisible && !prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : isVisible
                    ? 'opacity-100'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: !prefersReducedMotion ? `${index * 100}ms` : '0ms' 
                }}
              >
                <div className="flex items-start gap-4">
                  <div 
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center flex-shrink-0`}
                    aria-hidden="true"
                  >
                    <cert.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-semibold text-foreground">
                        {cert.title}
                      </h4>
                      {cert.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">
                          {t.achievements.featured}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {cert.issuer} • {cert.date}
                    </p>
                    <p className="text-sm text-muted-foreground/80">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" aria-hidden="true" />
            {t.achievements.highlights.title}
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <article
                key={achievement.id}
                className={`group card-glass p-5 card-hover transition-all duration-700 ${
                  isVisible && !prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : isVisible
                    ? 'opacity-100'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: !prefersReducedMotion ? `${(index + 2) * 100}ms` : '0ms' 
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <achievement.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <h4 className="font-semibold text-foreground">
                    {achievement.title}
                  </h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  {achievement.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-green-400" aria-hidden="true" />
            {t.achievements.education.title}
          </h3>
          
          <div className="space-y-4">
            {education.map((edu, index) => (
              <article
                key={edu.id}
                className={`group card-glass p-6 transition-all duration-700 ${
                  isVisible && !prefersReducedMotion
                    ? 'opacity-100 translate-y-0'
                    : isVisible
                    ? 'opacity-100'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: !prefersReducedMotion ? `${(index + 5) * 100}ms` : '0ms' 
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">
                      {edu.title}
                    </h4>
                    <p className="text-muted-foreground">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary/50 text-sm text-muted-foreground self-start">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground/80">
                  {edu.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
