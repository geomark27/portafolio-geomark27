import type { ExperienceRecord } from '@/lib/admin-types';
import type { Messages } from '@/lib/i18n';
import styles from './Career.module.css';

const MONTHS: Record<string, string> = {
  jan: '01', ene: '01', feb: '02', mar: '03', apr: '04', abr: '04', may: '05', jun: '06',
  jul: '07', aug: '08', ago: '08', sep: '09', set: '09', oct: '10', nov: '11', dec: '12', dic: '12',
};

/** "Sep 2025 – Present" → "2025-09". Falls back to the raw text. */
function startDate(period: string): string {
  const match = period.match(/([A-Za-zÁÉÍÓÚáéíóú]{3})[A-Za-zÁÉÍÓÚáéíóú]*\.?\s+(\d{4})/);
  if (!match) return period;
  const month = MONTHS[match[1].toLowerCase()];
  return month ? `${match[2]}-${month}` : match[2];
}

function isCurrent(period: string) {
  return /present|actual|now|hoy/i.test(period);
}

export default function Career({ experiences, t }: { experiences: ExperienceRecord[]; t: Messages['career'] }) {
  return (
    <section id="career" className={`page ${styles.section}`}>
      <h2 className={styles.title}>{t.heading}</h2>
      <ol className={styles.log}>
        {experiences.map((item) => (
          <li key={item.id} className={styles.commit}>
            <span aria-hidden="true" className={styles.node}>
              *
            </span>
            <div>
              <div className={styles.line}>
                <span className={styles.date}>{startDate(item.period)}</span>
                {isCurrent(item.period) && <span className={styles.head}>{t.head}</span>}
                <strong className={styles.role}>
                  {item.role} @ {item.company}
                </strong>
              </div>
              {item.highlights.length > 0 && (
                <ul className={styles.body}>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
