/**
 * UI copy in English and Spanish. Safe to import from client components:
 * only plain data and pure helpers live here (see lib/i18n-server.ts for
 * reading the visitor's locale).
 */
export const LOCALES = ['en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_COOKIE = 'lang';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Replaces `{name}` placeholders. */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

export const messages = {
  en: {
    meta: {
      title: 'Marcos Ramos — Software Engineer',
      description:
        'Backend and developer-tooling engineer. Senior Software Engineer at Global Hitss and founder of Kaelence. Go, Rust, Java and .NET; AWS Solutions Architect.',
      ogDescription: 'I build the systems, then the tools that make them easy to run.',
    },
    topBar: {
      commandLabel: 'Command',
      placeholder: 'projects · experience · contact · theme',
      nav: { projects: 'projects', career: 'career', contact: 'contact' },
      languageLabel: 'Language',
      help: 'try: projects · career · contact · draco · theme green · lang es',
      notFound: 'command not found: {command}',
      themes: 'themes: {list}',
      themeSet: 'theme: {name}',
      languages: 'languages: en · es',
    },
    hero: {
      tagline: 'Backend and developer-tooling engineer. I build the systems, then the tools that make them easy to run.',
      projectsCta: './projects',
      mailCta: 'mail marcos',
      facts: {
        role: 'role',
        at: 'at',
        founder: 'founder',
        location: 'location',
        uptime: 'uptime',
        langs: 'langs',
        cloud: 'cloud',
        status: 'status',
      },
      kaelence: 'Kaelence — engineering for complex systems',
      uptimeValue: '{years}+ years in production',
    },
    projects: {
      heading: '$ ls ~/projects',
      flag: '--sort=recent',
      count: '{count} packages · select one',
      open: 'open repository ↗',
      private: 'private repository · demo on request',
    },
    career: {
      heading: '$ git log --career --graph',
      head: '(HEAD → now)',
    },
    contact: {
      prompt: '$ mail -s "hello" marcos',
      title: 'Got a system to build, scale or untangle?',
    },
    status: {
      theme: 'theme: {name}',
      switchTheme: 'Switch accent theme',
    },
  },
  es: {
    meta: {
      title: 'Marcos Ramos — Ingeniería de software',
      description:
        'Construyo sistemas backend y herramientas para desarrolladores. Senior Software Engineer en Global Hitss; fundé Kaelence. Go, Rust, Java y .NET; AWS Solutions Architect.',
      ogDescription: 'Construyo los sistemas y luego las herramientas que los hacen fáciles de operar.',
    },
    topBar: {
      commandLabel: 'Comando',
      placeholder: 'proyectos · trayectoria · contacto · tema',
      nav: { projects: 'proyectos', career: 'trayectoria', contact: 'contacto' },
      languageLabel: 'Idioma',
      help: 'prueba: proyectos · trayectoria · contacto · draco · tema green · lang en',
      notFound: 'comando no encontrado: {command}',
      themes: 'temas: {list}',
      themeSet: 'tema: {name}',
      languages: 'idiomas: en · es',
    },
    hero: {
      tagline: 'Backend y herramientas para desarrolladores. Construyo los sistemas y luego las herramientas que los hacen fáciles de operar.',
      projectsCta: './proyectos',
      mailCta: 'mail marcos',
      facts: {
        role: 'rol',
        at: 'empresa',
        founder: 'fundé',
        location: 'ubicación',
        uptime: 'uptime',
        langs: 'lenguajes',
        cloud: 'nube',
        status: 'estado',
      },
      kaelence: 'Kaelence — ingeniería para sistemas complejos',
      uptimeValue: '{years}+ años en producción',
    },
    projects: {
      heading: '$ ls ~/proyectos',
      flag: '--sort=recientes',
      count: '{count} paquetes · elige uno',
      open: 'abrir repositorio ↗',
      private: 'repositorio privado · demo a pedido',
    },
    career: {
      heading: '$ git log --trayectoria --graph',
      head: '(HEAD → hoy)',
    },
    contact: {
      prompt: '$ mail -s "hola" marcos',
      title: '¿Tienes un sistema que construir, escalar o desenredar?',
    },
    status: {
      theme: 'tema: {name}',
      switchTheme: 'Cambiar el color de acento',
    },
  },
} satisfies Record<Locale, unknown>;

export type Messages = (typeof messages)['en'];

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
