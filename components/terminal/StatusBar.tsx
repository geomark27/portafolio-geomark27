'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { format, type Messages } from '@/lib/i18n';
import styles from './StatusBar.module.css';

export default function StatusBar({ owner, t }: { owner: string; t: Messages['status'] }) {
  const { theme, cycleTheme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`page ${styles.bar}`}>
        <span className={styles.mode}>NORMAL</span>
        <span>main</span>
        <button type="button" className={styles.theme} onClick={cycleTheme} title={t.switchTheme}>
          {format(t.theme, { name: theme })}
        </button>
        <span className={styles.copy}>
          © {year} {owner} · Kaelence
        </span>
      </div>
    </footer>
  );
}
