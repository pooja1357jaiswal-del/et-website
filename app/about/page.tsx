import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'About',
  description: 'Learn more about Emrald Technologies, a technology company focused on digital products, AI, automation and business software.',
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="About"
              title="About Emrald Technologies"
              description="Emrald Technologies is a technology company focused on building digital products, AI systems, automation tools, websites and software around real business needs."
            />
            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-[#0d1110] p-8">
                <p className="text-base leading-7 text-secondary">
                  Emrald works across digital products, websites, AI, automation, software and business technology to help businesses operate more clearly and grow more intentionally.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-[#0d1110] p-8">
                <p className="text-base leading-7 text-secondary">
                  We don't believe technology should exist simply because it can be built. It should make something simpler, faster, smarter or more scalable for the people and businesses behind it.
                </p>
              </div>
            </div>
            <div className="mt-12 flex justify-center">
              <Button asChild>
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
