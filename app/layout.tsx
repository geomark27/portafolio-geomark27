import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Providers from '@/components/Providers';
import { themeBootScript } from '@/contexts/ThemeContext';
import { getMessages } from '@/lib/i18n';
import { getLocale } from '@/lib/i18n-server';
import './globals.css';

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = getMessages(locale);

  return {
    title: meta.title,
    description: meta.description,
    keywords: ['Software Engineer', 'Backend', 'Developer tools', 'Distributed systems', 'Go', 'Rust', 'AWS', 'Kaelence'],
    authors: [{ name: 'Marcos Ramos' }],
    openGraph: {
      title: meta.title,
      description: meta.ogDescription,
      type: 'website',
      locale: locale === 'es' ? 'es_EC' : 'en_US',
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#0E0F0D',
  colorScheme: 'dark',
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} data-accent="amber" className={`${mono.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
