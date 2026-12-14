import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SectionHeading } from '@/components/ui/section-heading';
import { services } from '@/data/site';

export const metadata = {
  title: 'Services',
  description: 'Explore Emrald Technologies website development, digital marketing, AI automation, software and app solutions.',
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Services"
              title="What we build."
              description="Emrald builds technology around real business needs, from digital presence and automation to software and customer experience."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service, index) => (
                <Link key={service.id} href={service.href} className="group rounded-[24px] border border-white/10 bg-[#0d1110] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.22em] text-muted">0{index + 1}</span>
                    <ArrowRight className="h-4 w-4 text-emerald-300 transition-transform group-hover:translate-x-1" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.05em] text-white">{service.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-secondary">{service.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-secondary">
                    {service.subServices.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Button asChild>
                <Link href="/contact">Start a Conversation</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
