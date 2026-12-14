import { ContactForm } from '@/components/contact-form';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata = {
  title: 'Contact',
  description: 'Start a conversation with Emrald Technologies about your next website, automation or digital product project.',
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
              <div>
                <div className="eyebrow mb-5">Contact</div>
                <h1 className="font-display text-5xl font-semibold tracking-[-0.08em] text-white md:text-7xl">Let's build what's next.</h1>
                <p className="mt-5 text-lg text-secondary">Tell us what you're trying to build, automate or improve.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
