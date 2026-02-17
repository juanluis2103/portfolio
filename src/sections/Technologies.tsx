import { useScrollAnimation, useReducedMotion } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/i18n/LanguageContext';

export function Technologies() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const prefersReducedMotion = useReducedMotion();

  const techCategories = [
    {
      title: t.tech.categories.frontend,
      color: 'from-blue-500 to-cyan-500',
      technologies: [
        { name: 'Angular', level: t.tech.levels.advanced, years: '2+', color: 'text-red-400' },
        { name: 'React', level: t.tech.levels.intermediate, years: '1+', color: 'text-cyan-400' },
        { name: 'TypeScript', level: t.tech.levels.advanced, years: '2+', color: 'text-blue-400' },
        { name: 'JavaScript', level: t.tech.levels.advanced, years: '3+', color: 'text-yellow-400' },
        { name: 'HTML/CSS', level: t.tech.levels.advanced, years: '3+', color: 'text-orange-400' },
        { name: 'Tailwind CSS', level: t.tech.levels.intermediate, years: '1+', color: 'text-cyan-400' },
      ],
    },
    {
      title: t.tech.categories.backend,
      color: 'from-green-500 to-emerald-500',
      technologies: [
        { name: 'Node.js', level: t.tech.levels.advanced, years: '2+', color: 'text-green-400' },
        { name: 'Express', level: t.tech.levels.advanced, years: '2+', color: 'text-gray-400' },
        { name: 'Restify', level: t.tech.levels.intermediate, years: '1+', color: 'text-blue-400' },
        { name: 'REST APIs', level: t.tech.levels.advanced, years: '2+', color: 'text-purple-400' },
        { name: 'GraphQL', level: t.tech.levels.basic, years: '< 1', color: 'text-pink-400' },
      ],
    },
    {
      title: t.tech.categories.databases,
      color: 'from-purple-500 to-pink-500',
      technologies: [
        { name: 'MongoDB', level: t.tech.levels.intermediate, years: '1+', color: 'text-green-400' },
        { name: 'PostgreSQL', level: t.tech.levels.intermediate, years: '1+', color: 'text-blue-400' },
        { name: 'MySQL', level: t.tech.levels.intermediate, years: '1+', color: 'text-orange-400' },
        { name: 'Redis', level: t.tech.levels.basic, years: '< 1', color: 'text-red-400' },
      ],
    },
    {
      title: t.tech.categories.cloud,
      color: 'from-orange-500 to-yellow-500',
      technologies: [
        { name: 'AWS', level: t.tech.levels.intermediate, years: '1+', color: 'text-orange-400' },
        { name: 'Google Cloud', level: t.tech.levels.basic, years: '< 1', color: 'text-red-400' },
        { name: 'Docker', level: t.tech.levels.intermediate, years: '1+', color: 'text-blue-400' },
        { name: 'CI/CD', level: t.tech.levels.basic, years: '< 1', color: 'text-green-400' },
      ],
    },
    {
      title: t.tech.categories.ai,
      color: 'from-pink-500 to-rose-500',
      technologies: [
        { name: 'OpenAI API', level: t.tech.levels.intermediate, years: '1+', color: 'text-green-400' },
        { name: 'Google AI', level: t.tech.levels.intermediate, years: '1+', color: 'text-blue-400' },
        { name: 'LangChain', level: t.tech.levels.basic, years: '< 1', color: 'text-white' },
        { name: 'Prompt Engineering', level: t.tech.levels.advanced, years: '1+', color: 'text-yellow-400' },
      ],
    },
    {
      title: t.tech.categories.tools,
      color: 'from-gray-500 to-slate-500',
      technologies: [
        { name: 'Git/GitHub', level: t.tech.levels.advanced, years: '2+', color: 'text-orange-400' },
        { name: 'VS Code', level: t.tech.levels.advanced, years: '2+', color: 'text-blue-400' },
        { name: 'Postman', level: t.tech.levels.advanced, years: '2+', color: 'text-orange-400' },
        { name: 'Figma', level: t.tech.levels.basic, years: '< 1', color: 'text-purple-400' },
      ],
    },
  ];

  return (
    <section
      id="tecnologias"
      ref={ref}
      className="section relative overflow-hidden"
      aria-labelledby="tech-title"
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
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 text-green-400 text-sm font-medium mb-4">
            {t.tech.badge}
          </span>
          <h2 
            id="tech-title"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            {t.tech.title}{' '}
            <span className="text-gradient">{t.tech.gradientText}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {t.tech.description}
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {techCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`group card-glass card-hover p-6 transition-all duration-700 ${
                isVisible && !prefersReducedMotion
                  ? 'opacity-100 translate-y-0'
                  : isVisible
                  ? 'opacity-100'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: !prefersReducedMotion ? `${categoryIndex * 100}ms` : '0ms' 
              }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5">
                <div 
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}
                  aria-hidden="true"
                >
                  <span className="text-white font-bold text-sm">
                    {category.title.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Technologies List */}
              <div className="space-y-3">
                {category.technologies.map((tech, techIndex) => (
                  <div
                    key={tech.name}
                    className={`flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/30 hover:border-primary/30 transition-all duration-300 ${
                      !prefersReducedMotion ? 'animate-fade-in' : ''
                    }`}
                    style={{ 
                      animationDelay: !prefersReducedMotion ? `${techIndex * 50}ms` : '0ms' 
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-sm font-medium ${tech.color}`}>
                        {tech.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="px-2 py-1 rounded-full bg-secondary/80 text-muted-foreground">
                        {tech.level}
                      </span>
                      <span className="text-muted-foreground/60">
                        {tech.years}y
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div 
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible && !prefersReducedMotion
              ? 'opacity-100 translate-y-0'
              : isVisible
              ? 'opacity-100'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-muted-foreground">
            {t.tech.learning}{' '}
            <span className="text-foreground">{t.hero.ctaContact.toLowerCase()}?</span>
          </p>
        </div>
      </div>
    </section>
  );
}
