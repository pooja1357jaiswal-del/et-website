import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SectionHeading } from '@/components/ui/section-heading';
import { articleCards, insightCategories } from '@/data/site';

export const metadata = {
  title: 'Insights',
  description: 'Ideas and analysis from Emrald Technologies on digital products, automation, AI and growth.',
};

export default function InsightsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Insights"
              title="Insights"
              description="A reusable article architecture for future thought leadership and practical business insights."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {insightCategories.map((category) => (
                <span key={category} className="rounded-full border border-white/10 bg-[#0d1110] px-3 py-2 text-xs uppercase tracking-[0.2em] text-secondary">
                  {category}
                </span>
              ))}
            </div>
            <div className="mt-10 rounded-[26px] border border-dashed border-white/15 bg-[#0d1110] p-10 text-center">
              <h2 className="font-display text-4xl font-semibold tracking-[-0.06em] text-white">Insights coming soon.</h2>
              <p className="mt-4 mx-auto max-w-2xl text-base text-secondary">Published articles and industry commentary will appear here as content is developed.</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {articleCards.map((article) => (
                <article key={article.href} className="rounded-[22px] border border-white/10 bg-[#0d1110] p-5">
                  <span className="inline-flex rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-emerald-300">{article.category}</span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.05em] text-white">{article.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-secondary">{article.excerpt}</p>
                  <Link href={article.href} className="mt-5 inline-flex text-sm text-emerald-300 hover:text-emerald-200">Read article</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
