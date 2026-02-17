import { useScrollAnimation, useReducedMotion } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/i18n/LanguageContext';
import { ExternalLink, Github, Folder } from 'lucide-react';

export function Projects() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const prefersReducedMotion = useReducedMotion();

  const projects = [
    {
      id: 1,
      title: t.projects.items.project1.title,
      description: t.projects.items.project1.description,
      image: '/project-1.jpg',
      tags: ['Angular', 'Node.js', 'MongoDB'],
      demoUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 2,
      title: t.projects.items.project2.title,
      description: t.projects.items.project2.description,
      image: '/project-2.jpg',
      tags: ['React', 'TypeScript', 'PostgreSQL'],
      demoUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 3,
      title: t.projects.items.project3.title,
      description: t.projects.items.project3.description,
      image: '/project-3.jpg',
      tags: ['Next.js', 'Tailwind', 'Prisma'],
      demoUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      featured: false,
    },
  ];

  return (
    <section
      id="proyectos"
      ref={ref}
      className="section relative overflow-hidden"
      aria-labelledby="projects-title"
    >
      {/* Background */}
      <div 
        className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-purple-500/5 to-transparent pointer-events-none" 
        aria-hidden="true" 
      />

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
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-400 text-sm font-medium mb-4">
            {t.projects.badge}
          </span>
          <h2 
            id="projects-title"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            {t.projects.title}{' '}
            <span className="text-gradient-purple">{t.projects.gradientText}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {t.projects.description}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`group relative card-glass overflow-hidden transition-all duration-700 ${
                isVisible && !prefersReducedMotion
                  ? 'opacity-100 translate-y-0'
                  : isVisible
                  ? 'opacity-100'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: !prefersReducedMotion ? `${index * 150}ms` : '0ms' 
              }}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                    {t.projects.featured}
                  </span>
                </div>
              )}

              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden bg-secondary/50">
                {/* Placeholder for project screenshot */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary/80 to-secondary/40">
                  <div className="text-center">
                    <Folder className="w-16 h-16 text-muted-foreground/50 mx-auto mb-2" aria-hidden="true" />
                    <p className="text-sm text-muted-foreground/60">Screenshot</p>
                  </div>
                </div>
                
                {/* Overlay on hover */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6"
                  aria-hidden="true"
                >
                  <div className="flex gap-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-blue-500 transition-colors"
                      aria-label={t.a11y.viewDemo}
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      {t.projects.viewDemo}
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
                      aria-label={t.a11y.viewCode}
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      {t.projects.viewCode}
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-secondary/50 text-xs text-muted-foreground border border-border/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover border effect */}
              <div 
                className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/30 rounded-xl transition-colors duration-300 pointer-events-none" 
                aria-hidden="true" 
              />
            </article>
          ))}
        </div>

        {/* View More CTA */}
        <div 
          className={`mt-12 text-center transition-all duration-700 delay-500 ${
            isVisible && !prefersReducedMotion
              ? 'opacity-100 translate-y-0'
              : isVisible
              ? 'opacity-100'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
            {t.projects.viewMore}
          </a>
        </div>
      </div>
    </section>
  );
}
