import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section className="section-shell border-t border-white/10 bg-[linear-gradient(180deg,rgba(13,17,16,0.5),rgba(13,17,16,0.9))]">
      <div className="container-shell">
        <div className="rounded-[24px] border border-white/10 bg-[#0d1110] p-8 md:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="eyebrow mb-5">Next step</div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.06em] text-white md:text-5xl">What are you trying to build?</h2>
              <p className="mt-4 text-base text-secondary md:text-lg">Tell us what you're trying to build, automate or improve.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Start a Conversation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="secondary" asChild size="lg">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
