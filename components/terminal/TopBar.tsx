'use client';

import { useEffect, useRef, useState, useTransition, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { THEMES, isTheme, useTheme } from '@/contexts/ThemeContext';
import { LOCALES, LOCALE_COOKIE, format, isLocale, type Locale, type Messages } from '@/lib/i18n';
import { SELECT_PACKAGE_EVENT } from './events';
import styles from './TopBar.module.css';

/** Accepted in both languages, whatever the page is showing. */
const SECTION_COMMANDS: Record<string, string> = {
  top: 'top',
  home: 'top',
  inicio: 'top',
  whoami: 'top',
  projects: 'projects',
  proyectos: 'projects',
  ls: 'projects',
  career: 'career',
  experience: 'career',
  trayectoria: 'career',
  experiencia: 'career',
  'git log': 'career',
  contact: 'contact',
  contacto: 'contact',
  mail: 'contact',
};

function scrollToSection(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

type Props = {
  handle: string;
  packageIds: string[];
  locale: Locale;
  t: Messages['topBar'];
};

export default function TopBar({ handle, packageIds, locale, t }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [isSwitching, startTransition] = useTransition();
  const { setTheme } = useTheme();

  // "/" focuses the command bar from anywhere on the page, like in draco.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  const switchLocale = (next: Locale) => {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
    startTransition(() => router.refresh());
  };

  const run = (raw: string) => {
    const command = raw
      .trim()
      .toLowerCase()
      .replace(/^[/$]\s*/, '')
      .replace(/^(cd\s+|\.\/|~\/)/, '')
      .replace(/\/$/, '');

    if (!command) return false;

    if (command === 'help' || command === 'ayuda' || command === '?') {
      setMessage(t.help);
      return false;
    }

    const [verb, argument] = command.split(/\s+/);

    if (verb === 'theme' || verb === 'tema') {
      if (isTheme(argument)) {
        setTheme(argument);
        setMessage(format(t.themeSet, { name: argument }));
        return true;
      }
      setMessage(format(t.themes, { list: THEMES.join(' · ') }));
      return false;
    }

    if (verb === 'lang' || verb === 'idioma') {
      if (isLocale(argument)) {
        switchLocale(argument);
        return true;
      }
      setMessage(t.languages);
      return false;
    }

    const section = SECTION_COMMANDS[command];
    if (section) {
      scrollToSection(section);
      return true;
    }

    const pkg = packageIds.find((id) => id === command);
    if (pkg) {
      window.dispatchEvent(new CustomEvent(SELECT_PACKAGE_EVENT, { detail: pkg }));
      scrollToSection('projects');
      return true;
    }

    setMessage(`${format(t.notFound, { command })} — ${t.help}`);
    return false;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (run(value)) {
      setValue('');
      inputRef.current?.blur();
    }
  };

  const themeVerb = locale === 'es' ? 'tema' : 'theme';
  const suggestions = [
    t.nav.projects,
    t.nav.career,
    t.nav.contact,
    ...THEMES.map((theme) => `${themeVerb} ${theme}`),
    `lang ${locale === 'es' ? 'en' : 'es'}`,
    ...packageIds,
  ];

  return (
    <header className={styles.header}>
      <div className={`page ${styles.bar}`}>
        <a href="#top" className={styles.path}>
          {handle} <span className={styles.accent}>~/portfolio</span>
        </a>

        <form role="search" className={styles.command} onSubmit={onSubmit}>
          <label htmlFor="cmd" className={styles.slash}>
            /<span className="visually-hidden">{t.commandLabel}</span>
          </label>
          <input
            ref={inputRef}
            id="cmd"
            type="text"
            list="cmd-suggestions"
            autoComplete="off"
            spellCheck={false}
            placeholder={t.placeholder}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setValue('');
                event.currentTarget.blur();
              }
            }}
            className={styles.input}
          />
          <datalist id="cmd-suggestions">
            {suggestions.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
          <kbd className={styles.kbd}>/</kbd>
          <p className={styles.message} role="status" aria-live="polite">
            {message}
          </p>
        </form>

        <nav aria-label="Main" className={styles.nav}>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#career">{t.nav.career}</a>
          <a href="#contact">{t.nav.contact}</a>
          <div role="group" aria-label={t.languageLabel} className={styles.locales} aria-busy={isSwitching}>
            {LOCALES.map((option) => (
              <button
                key={option}
                type="button"
                lang={option}
                aria-pressed={option === locale}
                className={`${styles.locale} ${option === locale ? styles.localeActive : ''}`}
                onClick={() => switchLocale(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
