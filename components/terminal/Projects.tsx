import { getPackages } from '@/lib/github';
import { format, type Locale, type Messages } from '@/lib/i18n';
import PackageBrowser from './PackageBrowser';
import styles from './Projects.module.css';

export default async function Projects({ locale, t }: { locale: Locale; t: Messages['projects'] }) {
  const packages = await getPackages(locale);

  return (
    <section id="projects" className={`page ${styles.section}`}>
      <div className={styles.heading}>
        <h2 className={styles.title}>
          {t.heading} <span>{t.flag}</span>
        </h2>
        <span className={styles.count}>{format(t.count, { count: packages.length })}</span>
      </div>
      <PackageBrowser packages={packages} labels={{ open: t.open, private: t.private }} />
    </section>
  );
}
