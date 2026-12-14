import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Button } from '@/components/ui/button';

const articleMap = {
  'coming-soon': {
    title: 'Insights coming soon',
    category: 'Technology',
    content: 'This article is currently being prepared. Real insights and business commentary will appear here when content is published.',
  },
  'coming-soon-2': {
    title: 'Insights coming soon',
    category: 'AI',
    content: 'This article is currently being prepared. Real insights and business commentary will appear here when content is published.',
  },
  'coming-soon-3': {
    title: 'Insights coming soon',
    category: 'Automation',
    content: 'This article is currently being prepared. Real insights and business commentary will appear here when content is published.',
  },
};

export async function generateStaticParams() {
  return Object.keys(articleMap).map((slug) => ({ slug }));
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = articleMap[resolvedParams.slug as keyof typeof articleMap];
  if (!article) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <div className="max-w-3xl">
              <Link href="/insights" className="inline-flex items-center gap-2 text-sm text-emerald-300 hover:text-emerald-200">
                <ArrowLeft className="h-4 w-4" /> Back to insights
              </Link>
              <div className="mt-6 inline-flex rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-emerald-300">{article.category}</div>
              <h1 className="mt-5 font-display text-5xl font-semibold tracking-[-0.08em] text-white md:text-6xl">{article.title}</h1>
              <p className="mt-6 text-base leading-7 text-secondary">{article.content}</p>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/contact">Start a Conversation</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
