import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { services, faqItems } from '@/data/site';

const serviceCopy: Record<string, { intro: string; provide: string[]; problems: string[]; approach: string[]; cta: string }> = {
  'website-development': {
    intro: 'Website development is about creating business-facing digital experiences that communicate clearly and convert with confidence.',
    provide: ['Business Websites', 'Landing Pages', 'E-commerce Websites', 'Portfolio Websites', 'Website Redesign', 'Custom Websites'],
    problems: ['Disconnected or outdated brand presence', 'Low conversion from weak user experience', 'The need for a site that matches business goals'],
    approach: ['Clarify goals and user needs', 'Design around structure and clarity', 'Build for speed, usability and conversion', 'Iterate based on real business feedback'],
    cta: 'Build a smarter digital presence',
  },
  'digital-marketing': {
    intro: 'Digital marketing helps businesses improve visibility, reach the right people and create momentum through better online execution.',
    provide: ['Social Media Marketing', 'SEO', 'Google Business Profile', 'Google Ads', 'Meta Ads', 'Performance Marketing'],
    problems: ['Limited visibility in the market', 'Inconsistent audience growth', 'Weak lead generation from digital channels'],
    approach: ['Define the audience and growth model', 'Build campaigns around channel fit', 'Improve performance through testing and refinement', 'Align marketing actions with sales goals'],
    cta: 'Create a stronger digital growth engine',
  },
  'ai-automation': {
    intro: 'AI automation supports more efficient customer interactions and back-office operations by reducing repetitive work and improving responsiveness.',
    provide: ['AI Chatbots', 'AI Voice Agents', 'AI Receptionists', 'AI Sales Calling Agents', 'AI Lead Qualification', 'AI Customer Support', 'Instagram Automation', 'AI Agents', 'AI Workflows', 'Custom AI Automation'],
    problems: ['Manual handling of repetitive tasks', 'Limited response speed for customer questions', 'Operational bottlenecks across support or lead handling'],
    approach: ['Map the workflow and decision points', 'Design automation around business rules', 'Integrate systems for real-world use', 'Refine based on ongoing operational data'],
    cta: 'Automate smarter customer workflows',
  },
  'whatsapp-automation': {
    intro: 'WhatsApp automation helps businesses respond faster, create clearer engagement and keep conversations moving without friction.',
    provide: ['Automated WhatsApp Replies', 'WhatsApp Appointment Booking', 'WhatsApp Follow-ups', 'WhatsApp Campaigns', 'WhatsApp AI Assistant'],
    problems: ['Slow response times to customer inquiries', 'Missed follow-ups and opportunities', 'Manual appointment and conversation management'],
    approach: ['Map recurring customer conversations', 'Automate response paths and reminders', 'Support booking and lead progression', 'Improve conversion through more timely communication'],
    cta: 'Turn WhatsApp into a revenue channel',
  },
  'lead-generation-sales-automation': {
    intro: 'Lead generation and sales automation helps businesses handle new opportunities more consistently and move them through the sales pipeline efficiently.',
    provide: ['Lead Generation', 'CRM Setup', 'Sales Pipeline', 'Automated Sales Follow-ups', 'Appointment Booking'],
    problems: ['Leads not being followed up quickly', 'Manual pipeline management', 'Limited visibility into sales progression'],
    approach: ['Define lead journey and conversion criteria', 'Create the tracking and follow-up process', 'Automate outreach and scheduling', 'Ensure opportunities progress without manual delays'],
    cta: 'Build a more reliable sales engine',
  },
  'software-development': {
    intro: 'Software development focuses on custom business systems and internal tools that address operational needs more precisely than off-the-shelf products.',
    provide: ['CRM Software', 'Business Management Software', 'ERP Systems', 'Customer Portals', 'Employee Portals', 'SaaS Platforms', 'Custom Software'],
    problems: ['Business processes are fragmented across tools', 'Generic software does not match workflows', 'Operations need custom visibility and control'],
    approach: ['Understand the business workflow and pain points', 'Design a clear system architecture', 'Build a usable product that fits the process', 'Support ongoing improvement and scaling'],
    cta: 'Design a system around how your business works',
  },
  'app-development': {
    intro: 'App development gives businesses and customers a purpose-built mobile experience that fits specific workflows, needs and brand expectations.',
    provide: ['Android Apps', 'iOS Apps', 'E-commerce Apps', 'Custom Apps'],
    problems: ['Business or customer journeys need a mobile experience', 'Existing tools do not support user needs well enough', 'A channel is missing for recurring engagement'],
    approach: ['Define the user journey and mobile goals', 'Design for clarity, usability and conversion', 'Develop with performance and business usage in mind', 'Refine based on real usage and feedback'],
    cta: 'Create a mobile experience built for growth',
  },
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const service = services.find((item) => item.id === resolvedParams.slug);
  if (!service) notFound();

  const copy = serviceCopy[resolvedParams.slug];
  if (!copy) notFound();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <div className="max-w-3xl">
              <div className="eyebrow mb-5">Service</div>
              <h1 className="font-display text-5xl font-semibold tracking-[-0.08em] text-white md:text-7xl">{service.title}</h1>
              <p className="mt-6 text-lg text-secondary md:text-xl">{service.description}</p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[24px] border border-white/10 bg-[#0d1110] p-8">
                <h2 className="font-display text-3xl font-semibold tracking-[-0.06em] text-white">Service introduction</h2>
                <p className="mt-5 text-base leading-7 text-secondary">{copy.intro}</p>
              </div>
              <div className="rounded-[24px] border border-emerald-500/20 bg-emerald-500/5 p-8">
                <p className="text-xs uppercase tracking-[0.22em] text-emerald-300">Focus</p>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.05em] text-white">{copy.cta}</h3>
                <Button asChild className="mt-6">
                  <Link href="/contact">Start a Conversation</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <div className="max-w-3xl">
              <h2 className="font-display text-4xl font-semibold tracking-[-0.06em] text-white">What we provide</h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {copy.provide.map((item) => (
                <div key={item} className="rounded-[20px] border border-white/10 bg-[#0d1110] p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="mt-4 text-base text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-semibold tracking-[-0.06em] text-white">Business problems we solve</h2>
                <ul className="mt-6 space-y-4">
                  {copy.problems.map((item) => (
                    <li key={item} className="flex gap-3 text-secondary">
                      <span className="mt-2 h-2 w-2 rounded-full bg-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-4xl font-semibold tracking-[-0.06em] text-white">How the service works</h2>
                <ul className="mt-6 space-y-4">
                  {copy.approach.map((item, index) => (
                    <li key={item} className="flex gap-4 rounded-[18px] border border-white/10 bg-[#0d1110] p-4 text-secondary">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-semibold text-emerald-300">{index + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <div className="max-w-3xl">
              <h2 className="font-display text-4xl font-semibold tracking-[-0.06em] text-white">Frequently asked questions</h2>
            </div>
            <div className="mt-8 space-y-4">
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-[20px] border border-white/10 bg-[#0d1110] p-5">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.04em] text-white">{item.question}</h3>
                  <p className="mt-3 text-sm leading-6 text-secondary">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell">
          <div className="container-shell">
            <div className="rounded-[24px] border border-emerald-500/20 bg-emerald-500/5 p-8 md:p-12">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-emerald-300">Next step</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.06em] text-white md:text-5xl">{copy.cta}</h2>
                </div>
                <Button asChild size="lg">
                  <Link href="/contact">
                    Start a Conversation <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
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
