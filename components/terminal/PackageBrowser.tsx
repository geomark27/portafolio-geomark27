'use client';

import { useEffect, useState } from 'react';
import type { PackageView } from '@/lib/packages';
import { SELECT_PACKAGE_EVENT } from './events';
import styles from './Projects.module.css';

type Props = {
  packages: PackageView[];
  labels: { open: string; private: string };
};

export default function PackageBrowser({ packages, labels }: Props) {
  const [picked, setPicked] = useState(packages[0]?.id);

  useEffect(() => {
    const onSelect = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (packages.some((pkg) => pkg.id === id)) setPicked(id);
    };
    window.addEventListener(SELECT_PACKAGE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PACKAGE_EVENT, onSelect);
  }, [packages]);

  const selected = packages.find((pkg) => pkg.id === picked) ?? packages[0];
  if (!selected) return null;

  return (
    <div className={styles.browser}>
      <ul className={styles.list}>
        {packages.map((pkg) => {
          const isSelected = pkg.id === selected.id;
          return (
            <li key={pkg.id}>
              <button
                type="button"
                className={`${styles.item} ${isSelected ? styles.itemSelected : ''}`}
                aria-current={isSelected ? 'true' : undefined}
                aria-controls="package-detail"
                onClick={() => setPicked(pkg.id)}
              >
                <span>
                  <span aria-hidden="true">{isSelected ? '› ' : '  '}</span>
                  {pkg.name}
                </span>
                <span className={styles.itemLang}>{pkg.lang}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <article id="package-detail" className={styles.detail} aria-live="polite">
        <div className={styles.detailHead}>
          <h3 className={styles.detailName}>{selected.name}</h3>
          <span className={styles.status}>{selected.status}</span>
        </div>
        <p className={styles.summary}>{selected.summary}</p>
        <div className={styles.cmd}>
          <div className={styles.cmdLabel}># {selected.cmdLabel}</div>
          <code>{selected.cmd}</code>
        </div>
        <ul className={styles.tags}>
          {selected.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {selected.url ? (
            <a href={selected.url} target="_blank" rel="noopener noreferrer" className={styles.repoLink}>
              {labels.open}
            </a>
          ) : (
            <span className={styles.muted}>{labels.private}</span>
          )}
          <span className={styles.muted}>{selected.meta}</span>
        </div>
      </article>
    </div>
  );
}
