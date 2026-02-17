export type Language = 'es' | 'en';

export interface Translations {
  // Header
  nav: {
    home: string;
    about: string;
    technologies: string;
    projects: string;
    achievements: string;
    contact: string;
  };

  // Hero
  hero: {
    badge: string;
    greeting: string;
    role: string;
    specialization: string;
    description: string;
    ctaProjects: string;
    ctaContact: string;
    stats: {
      angular: string;
      react: string;
      projects: string;
      technologies: string;
    };
  };

  // About
  about: {
    badge: string;
    title: string;
    gradientText: string;
    bio1: string;
    bio2: string;
    bio3: string;
    skillsTitle: string;
    skills: string[];
    personalInfo: {
      location: string;
      experience: string;
      email: string;
    };
  };

  // Technologies
  tech: {
    badge: string;
    title: string;
    gradientText: string;
    description: string;
    learning: string;
    categories: {
      frontend: string;
      backend: string;
      databases: string;
      cloud: string;
      ai: string;
      tools: string;
    };
    levels: {
      advanced: string;
      intermediate: string;
      basic: string;
    };
  };

  // Projects
  projects: {
    badge: string;
    title: string;
    gradientText: string;
    description: string;
    featured: string;
    viewDemo: string;
    viewCode: string;
    viewMore: string;
    items: {
      project1: {
        title: string;
        description: string;
      };
      project2: {
        title: string;
        description: string;
      };
      project3: {
        title: string;
        description: string;
      };
    };
  };

  // Achievements
  achievements: {
    badge: string;
    title: string;
    gradientText: string;
    description: string;
    certifications: {
      title: string;
      googleAI: {
        title: string;
        description: string;
      };
      masterJS: {
        title: string;
        description: string;
      };
    };
    highlights: {
      title: string;
      achievement1: {
        title: string;
        description: string;
      };
      achievement2: {
        title: string;
        description: string;
      };
      achievement3: {
        title: string;
        description: string;
      };
    };
    education: {
      title: string;
      degree: string;
      institution: string;
      period: string;
      description: string;
    };
    featured: string;
  };

  // Contact
  contact: {
    badge: string;
    title: string;
    gradientText: string;
    description: string;
    infoTitle: string;
    availability: string;
    responseTime: string;
    followMe: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      send: string;
      sending: string;
      success: string;
      error: string;
    };
    validation: {
      nameRequired: string;
      nameMinLength: string;
      emailRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageRequired: string;
      messageMinLength: string;
    };
  };

  // Footer
  footer: {
    description: string;
    quickLinks: string;
    contact: string;
    rights: string;
    madeWith: string;
    scrollTop: string;
  };

  // Accessibility
  a11y: {
    skipToContent: string;
    linkedinProfile: string;
    githubProfile: string;
    viewDemo: string;
    viewCode: string;
    connectLinkedIn: string;
    viewGitHub: string;
    readingProgress: string;
    openMenu: string;
    closeMenu: string;
  };
}

export const translations: Record<Language, Translations> = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre Mí',
      technologies: 'Tecnologías',
      projects: 'Proyectos',
      achievements: 'Logros',
      contact: 'Contacto',
    },
    hero: {
      badge: 'Disponible para nuevos proyectos',
      greeting: 'Hola, soy',
      role: 'Desarrollador Web Full Stack especializado en',
      specialization: 'Angular & React',
      description: 'Más de 2 años de experiencia creando aplicaciones web modernas, APIs robustas e integraciones con inteligencia artificial. Apasionado por el código limpio y la experiencia de usuario.',
      ctaProjects: 'Ver Proyectos',
      ctaContact: 'Contáctame',
      stats: {
        angular: 'Años Angular',
        react: 'Años React',
        projects: 'Proyectos',
        technologies: 'Tecnologías',
      },
    },
    about: {
      badge: '¿Quién soy?',
      title: 'Un desarrollador apasionado por crear',
      gradientText: 'experiencias digitales',
      bio1: '[Aquí puedes escribir tu biografía personal. Habla sobre tu trayectoria, qué te motivó a convertirte en desarrollador, y cuáles son tus valores profesionales.]',
      bio2: '[Comparte tu experiencia trabajando con diferentes tecnologías, los tipos de proyectos que más te apasionan, y cualquier dato interesante sobre tu carrera profesional.]',
      bio3: '[Menciona tus objetivos a futuro, qué estás aprendiendo actualmente, y cómo te gustaría contribuir en el mundo del desarrollo web.]',
      skillsTitle: 'Lo que me define:',
      skills: [
        'Código limpio',
        'Aprendizaje continuo',
        'Trabajo en equipo',
        'Atención al detalle',
        'Resolución de problemas',
        'Mentoría',
      ],
      personalInfo: {
        location: 'Ubicación',
        experience: 'Experiencia',
        email: 'Email',
      },
    },
    tech: {
      badge: 'Stack Tecnológico',
      title: 'Tecnologías que',
      gradientText: 'domino',
      description: 'Un conjunto diverso de herramientas y tecnologías que utilizo para crear soluciones robustas y escalables.',
      learning: 'Siempre aprendiendo nuevas tecnologías.',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        databases: 'Bases de Datos',
        cloud: 'Cloud & DevOps',
        ai: 'IA & Automatización',
        tools: 'Herramientas',
      },
      levels: {
        advanced: 'Avanzado',
        intermediate: 'Intermedio',
        basic: 'Básico',
      },
    },
    projects: {
      badge: 'Portafolio',
      title: 'Proyectos',
      gradientText: 'destacados',
      description: 'Una selección de proyectos que demuestran mis habilidades y experiencia en desarrollo web.',
      featured: 'Destacado',
      viewDemo: 'Ver Demo',
      viewCode: 'Código',
      viewMore: 'Ver más en GitHub',
      items: {
        project1: {
          title: 'Proyecto 1',
          description: '[Descripción de tu primer proyecto. Explica qué problema resuelve, las tecnologías utilizadas y los resultados obtenidos.]',
        },
        project2: {
          title: 'Proyecto 2',
          description: '[Descripción de tu segundo proyecto. Destaca las funcionalidades principales y tu contribución al proyecto.]',
        },
        project3: {
          title: 'Proyecto 3',
          description: '[Descripción de tu tercer proyecto. Menciona cualquier desafío interesante que hayas superado.]',
        },
      },
    },
    achievements: {
      badge: 'Reconocimientos',
      title: 'Certificaciones y',
      gradientText: 'logros',
      description: 'Un vistazo a mis certificaciones profesionales y los hitos que he alcanzado en mi carrera como desarrollador.',
      certifications: {
        title: 'Certificaciones Profesionales',
        googleAI: {
          title: 'Google Generative AI Leader',
          description: '[Descripción de la certificación y lo que significa para tu carrera profesional.]',
        },
        masterJS: {
          title: 'Master de Frameworks JavaScript',
          description: '[Descripción de los frameworks cubiertos y las habilidades demostradas.]',
        },
      },
      highlights: {
        title: 'Logros Destacados',
        achievement1: {
          title: '[Logro destacado 1]',
          description: '[Descripción de un logro importante en tu carrera, como un proyecto exitoso o reconocimiento.]',
        },
        achievement2: {
          title: '[Logro destacado 2]',
          description: '[Otro logro significativo que demuestre tus habilidades o contribuciones.]',
        },
        achievement3: {
          title: '[Logro destacado 3]',
          description: '[Un tercer logro que complemente tu perfil profesional.]',
        },
      },
      education: {
        title: 'Formación Académica',
        degree: '[Tu título o formación]',
        institution: '[Institución educativa]',
        period: '[Período de estudio]',
        description: '[Breve descripción de tu formación académica.]',
      },
      featured: 'Destacado',
    },
    contact: {
      badge: 'Contacto',
      title: 'Trabajemos',
      gradientText: 'juntos',
      description: '¿Tienes un proyecto en mente? Me encantaría escuchar sobre él. Envíame un mensaje y conversemos.',
      infoTitle: 'Información de contacto',
      availability: 'Disponible para proyectos',
      responseTime: 'Tiempo de respuesta: 24-48 horas',
      followMe: 'Sígueme en',
      form: {
        name: 'Nombre',
        namePlaceholder: 'Tu nombre',
        email: 'Email',
        emailPlaceholder: 'tu@email.com',
        subject: 'Asunto',
        subjectPlaceholder: '¿Sobre qué quieres hablar?',
        message: 'Mensaje',
        messagePlaceholder: 'Cuéntame sobre tu proyecto...',
        send: 'Enviar mensaje',
        sending: 'Enviando...',
        success: '¡Mensaje enviado correctamente! Te responderé pronto.',
        error: 'Hubo un error al enviar el mensaje. Por favor intenta de nuevo.',
      },
      validation: {
        nameRequired: 'El nombre es requerido',
        nameMinLength: 'El nombre debe tener al menos 2 caracteres',
        emailRequired: 'El email es requerido',
        emailInvalid: 'Por favor ingresa un email válido',
        subjectRequired: 'El asunto es requerido',
        messageRequired: 'El mensaje es requerido',
        messageMinLength: 'El mensaje debe tener al menos 10 caracteres',
      },
    },
    footer: {
      description: 'Desarrollador Web Full Stack especializado en Angular y React. Apasionado por crear soluciones digitales innovadoras y escalables.',
      quickLinks: 'Enlaces rápidos',
      contact: 'Contacto',
      rights: 'Todos los derechos reservados.',
      madeWith: 'Hecho con',
      scrollTop: 'Volver al inicio de la página',
    },
    a11y: {
      skipToContent: 'Saltar al contenido principal',
      linkedinProfile: 'Visitar mi perfil de LinkedIn',
      githubProfile: 'Visitar mi perfil de GitHub',
      viewDemo: 'Ver demo del proyecto',
      viewCode: 'Ver código del proyecto',
      connectLinkedIn: 'Conectar en LinkedIn',
      viewGitHub: 'Ver perfil de GitHub',
      readingProgress: 'Progreso de lectura de la página',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
  },

  en: {
    nav: {
      home: 'Home',
      about: 'About Me',
      technologies: 'Technologies',
      projects: 'Projects',
      achievements: 'Achievements',
      contact: 'Contact',
    },
    hero: {
      badge: 'Available for new projects',
      greeting: "Hi, I'm",
      role: 'Full Stack Web Developer specialized in',
      specialization: 'Angular & React',
      description: 'Over 2 years of experience building modern web applications, robust APIs, and AI integrations. Passionate about clean code and user experience.',
      ctaProjects: 'View Projects',
      ctaContact: 'Contact Me',
      stats: {
        angular: 'Years Angular',
        react: 'Years React',
        projects: 'Projects',
        technologies: 'Technologies',
      },
    },
    about: {
      badge: 'Who am I?',
      title: 'A developer passionate about creating',
      gradientText: 'digital experiences',
      bio1: '[Write your personal biography here. Talk about your journey, what motivated you to become a developer, and your professional values.]',
      bio2: '[Share your experience working with different technologies, the types of projects you are most passionate about, and any interesting facts about your professional career.]',
      bio3: '[Mention your future goals, what you are currently learning, and how you would like to contribute to the web development world.]',
      skillsTitle: 'What defines me:',
      skills: [
        'Clean code',
        'Continuous learning',
        'Teamwork',
        'Attention to detail',
        'Problem solving',
        'Mentorship',
      ],
      personalInfo: {
        location: 'Location',
        experience: 'Experience',
        email: 'Email',
      },
    },
    tech: {
      badge: 'Tech Stack',
      title: 'Technologies I',
      gradientText: 'master',
      description: 'A diverse set of tools and technologies I use to create robust and scalable solutions.',
      learning: 'Always learning new technologies.',
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
        databases: 'Databases',
        cloud: 'Cloud & DevOps',
        ai: 'AI & Automation',
        tools: 'Tools',
      },
      levels: {
        advanced: 'Advanced',
        intermediate: 'Intermediate',
        basic: 'Basic',
      },
    },
    projects: {
      badge: 'Portfolio',
      title: 'Featured',
      gradientText: 'Projects',
      description: 'A selection of projects that demonstrate my skills and experience in web development.',
      featured: 'Featured',
      viewDemo: 'View Demo',
      viewCode: 'Code',
      viewMore: 'View more on GitHub',
      items: {
        project1: {
          title: 'Project 1',
          description: '[Description of your first project. Explain what problem it solves, the technologies used, and the results achieved.]',
        },
        project2: {
          title: 'Project 2',
          description: '[Description of your second project. Highlight the main features and your contribution to the project.]',
        },
        project3: {
          title: 'Project 3',
          description: '[Description of your third project. Mention any interesting challenges you overcame.]',
        },
      },
    },
    achievements: {
      badge: 'Recognitions',
      title: 'Certifications &',
      gradientText: 'Achievements',
      description: 'A look at my professional certifications and milestones I have reached in my career as a developer.',
      certifications: {
        title: 'Professional Certifications',
        googleAI: {
          title: 'Google Generative AI Leader',
          description: '[Description of the certification and what it means for your professional career.]',
        },
        masterJS: {
          title: 'JavaScript Frameworks Master',
          description: '[Description of the frameworks covered and skills demonstrated.]',
        },
      },
      highlights: {
        title: 'Highlighted Achievements',
        achievement1: {
          title: '[Highlighted Achievement 1]',
          description: '[Description of an important achievement in your career, such as a successful project or recognition.]',
        },
        achievement2: {
          title: '[Highlighted Achievement 2]',
          description: '[Another significant achievement that demonstrates your skills or contributions.]',
        },
        achievement3: {
          title: '[Highlighted Achievement 3]',
          description: '[A third achievement that complements your professional profile.]',
        },
      },
      education: {
        title: 'Education',
        degree: '[Your degree or education]',
        institution: '[Educational institution]',
        period: '[Study period]',
        description: '[Brief description of your academic background.]',
      },
      featured: 'Featured',
    },
    contact: {
      badge: 'Contact',
      title: "Let's work",
      gradientText: 'together',
      description: 'Have a project in mind? I would love to hear about it. Send me a message and let\'s talk.',
      infoTitle: 'Contact Information',
      availability: 'Available for projects',
      responseTime: 'Response time: 24-48 hours',
      followMe: 'Follow me on',
      form: {
        name: 'Name',
        namePlaceholder: 'Your name',
        email: 'Email',
        emailPlaceholder: 'you@email.com',
        subject: 'Subject',
        subjectPlaceholder: 'What would you like to talk about?',
        message: 'Message',
        messagePlaceholder: 'Tell me about your project...',
        send: 'Send message',
        sending: 'Sending...',
        success: 'Message sent successfully! I will get back to you soon.',
        error: 'There was an error sending the message. Please try again.',
      },
      validation: {
        nameRequired: 'Name is required',
        nameMinLength: 'Name must be at least 2 characters',
        emailRequired: 'Email is required',
        emailInvalid: 'Please enter a valid email',
        subjectRequired: 'Subject is required',
        messageRequired: 'Message is required',
        messageMinLength: 'Message must be at least 10 characters',
      },
    },
    footer: {
      description: 'Full Stack Web Developer specialized in Angular and React. Passionate about creating innovative and scalable digital solutions.',
      quickLinks: 'Quick Links',
      contact: 'Contact',
      rights: 'All rights reserved.',
      madeWith: 'Made with',
      scrollTop: 'Back to top of page',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      linkedinProfile: 'Visit my LinkedIn profile',
      githubProfile: 'Visit my GitHub profile',
      viewDemo: 'View project demo',
      viewCode: 'View project code',
      connectLinkedIn: 'Connect on LinkedIn',
      viewGitHub: 'View GitHub profile',
      readingProgress: 'Page reading progress',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
  },
};
