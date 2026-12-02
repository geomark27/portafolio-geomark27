import type { ExperienceRecord, SiteProfile } from '@/lib/admin-types';
import { format, type Messages } from '@/lib/i18n';
import styles from './Hero.module.css';

const PALETTE = ['#F2B33D', '#7BD88F', '#6CB6FF', '#E07A9B', '#B9A3FF', '#E8E6DF'];

type Props = {
  profile: SiteProfile;
  current?: ExperienceRecord;
  t: Messages['hero'];
};

export default function Hero({ profile, current, t }: Props) {
  const [first = '', last = ''] = profile.name.toLowerCase().split(/\s+/);

  return (
    <section id="top" className={`page ${styles.hero}`}>
      <div className={styles.intro}>
        <span className={styles.prompt}>$ whoami</span>
        <h1 className={styles.name}>
          {first}
          <br />
          {last}
          <span className={styles.cursor}>_</span>
        </h1>
        <p className={styles.tagline}>{t.tagline}</p>
        <div className={styles.actions}>
          <a href="#projects" className={styles.primary}>
            {t.projectsCta}
          </a>
          <a href="#contact" className={styles.secondary}>
            {t.mailCta}
          </a>
        </div>
      </div>

      <div className={styles.fetch}>
        <div className={styles.prompt}>$ fetch --profile</div>
        <dl className={styles.facts}>
          <dt>{t.facts.role}</dt>
          <dd>{profile.headline}</dd>
          {current && (
            <>
              <dt>{t.facts.at}</dt>
              <dd>{current.company}</dd>
            </>
          )}
          <dt>{t.facts.founder}</dt>
          <dd>{t.kaelence}</dd>
          <dt>{t.facts.location}</dt>
          <dd>Guayaquil, EC · UTC−5</dd>
          <dt>{t.facts.uptime}</dt>
          <dd>{format(t.uptimeValue, { years: profile.years_experience })}</dd>
          <dt>{t.facts.langs}</dt>
          <dd>go rust java c# typescript php</dd>
          <dt>{t.facts.cloud}</dt>
          <dd>aws (solutions architect) azure gcp</dd>
          <dt>{t.facts.status}</dt>
          <dd className={profile.is_available ? styles.available : styles.unavailable}>
            {profile.is_available ? '●' : '○'} {profile.availability_text.toLowerCase()}
          </dd>
        </dl>
        <div className={styles.palette} aria-hidden="true">
          {PALETTE.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </div>
      </div>
    </section>
  );
}
