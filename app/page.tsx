import TopBar from '@/components/terminal/TopBar';
import Hero from '@/components/terminal/Hero';
import Projects from '@/components/terminal/Projects';
import Career from '@/components/terminal/Career';
import Contact from '@/components/terminal/Contact';
import StatusBar from '@/components/terminal/StatusBar';
import { getExperiences, getSiteProfile, localizeExperiences, localizeProfile } from '@/lib/content';
import { getMessages } from '@/lib/i18n';
import { getLocale } from '@/lib/i18n-server';
import { packages } from '@/lib/packages';

function githubHandle(url: string) {
  return url.replace(/\/+$/, '').split('/').pop() || 'geomark27';
}

export default async function Home() {
  const [locale, rawProfile, rawExperiences] = await Promise.all([getLocale(), getSiteProfile(), getExperiences()]);
  const t = getMessages(locale);
  const profile = localizeProfile(rawProfile, locale);
  const experiences = localizeExperiences(rawExperiences, locale);

  return (
    <>
      <TopBar
        handle={githubHandle(profile.github_url)}
        packageIds={packages.map((pkg) => pkg.id)}
        locale={locale}
        t={t.topBar}
      />
      <main>
        <Hero profile={profile} current={experiences[0]} t={t.hero} />
        <Projects locale={locale} t={t.projects} />
        <Career experiences={experiences} t={t.career} />
        <Contact profile={profile} t={t.contact} />
      </main>
      <StatusBar owner={profile.name} t={t.status} />
    </>
  );
}
