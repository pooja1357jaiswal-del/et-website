import type { Metadata, Viewport } from 'next';
import { Geist, Inter } from 'next/font/google';
import './globals.css';

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Emrald Technologies',
    template: '%s | Emrald Technologies',
  },
  description:
    'Emrald Technologies builds websites, AI systems, software, automation and digital experiences designed to help businesses grow.',
  keywords: ['Emrald Technologies', 'website development', 'AI automation', 'software development', 'business technology'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Emrald Technologies',
    title: 'Emrald Technologies',
    description: 'Build. Automate. Scale.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emrald Technologies',
    description: 'Build. Automate. Scale.',
  },
  alternates: {
    canonical: '/',
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${inter.variable} bg-background text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
