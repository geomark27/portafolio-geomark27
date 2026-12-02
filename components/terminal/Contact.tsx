import type { SiteProfile } from '@/lib/admin-types';
import type { Messages } from '@/lib/i18n';
import styles from './Contact.module.css';

export default function Contact({ profile, t }: { profile: SiteProfile; t: Messages['contact'] }) {
  return (
    <section id="contact" className={`page ${styles.section}`}>
      <div className={styles.box}>
        <span className={styles.prompt}>{t.prompt}</span>
        <h2 className={styles.title}>{t.title}</h2>
        <div className={styles.actions}>
          <a href={`mailto:${profile.email}`} className={styles.primary}>
            {profile.email}
          </a>
          <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
            github
          </a>
          <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
            linkedin
          </a>
        </div>
      </div>
    </section>
  );
}
