import Link from 'next/link';
import { ArrowRight, Sparkles, Workflow, Gauge, BriefcaseBusiness } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ServicesGrid } from '@/components/services-grid';
import { TeamProfiles } from '@/components/team-profiles';
import { CtaSection } from '@/components/cta-section';
import { processSteps, articleCards } from '@/data/site';

const technologyStack = [
  'Web Experience',
  'Automation Systems',
  'AI Workflows',
  'Custom Software',
  'Business Operations',
  'Growth Infrastructure',
  'App Experiences',
  'Marketing Technology',
];

const projectHighlights = [
  {
    name: 'Shreeji Properties',
    category: 'Real estate',
    summary: 'A polished property experience bringing residential and commercial listings across Mumbai together in one clear place.',
  },
  {
    name: 'Wedloom',
    category: 'Wedding films & events',
    summary: 'A cinematic showcase for wedding films and celebrations, with imagery at the heart of the browsing experience.',
  },
  {
    name: 'CanvaPort',
    category: 'Art marketplace',
    summary: 'A digital destination for discovering original art and independent Indian artists.',
  },
  {
    name: 'KP Properties',
    category: 'Property listings',
    summary: 'A visual catalogue presenting premium homes, villas, and investment listings.',
  },
  {
    name: 'Krishna Furniture',
    category: 'Furniture & interiors',
    summary: 'A service-led website presenting custom furniture, kitchens, and interior finishes.',
  },
  {
    name: 'Sanjeevani Dental Clinic',
    category: 'Healthcare',
    summary: 'A refined clinic experience introducing dental services and appointment options.',
  },
  {
    name: 'Vigneshwara Cafe',
    category: 'Restaurant',
    summary: 'An inviting restaurant website celebrating South Indian flavours and the cafe experience.',
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,197,142,0.2),transparent_40%)]" />
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="container-shell relative py-20 md:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="eyebrow mb-6">Emrald Technologies</div>
                <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[0.9] tracking-[-0.08em] text-white md:text-7xl lg:text-[96px]">
                  Build. Automate. Scale.
                </h1>
                <p className="mt-6 max-w-xl text-xl text-secondary md:text-2xl">Technology built around your business.</p>
                <p className="mt-5 max-w-xl text-base leading-7 text-secondary md:text-lg">
                  Emrald Technologies builds websites, AI solutions, automation systems, software and digital experiences designed to help businesses grow.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="/contact">
                      Start a Conversation
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/services">Explore Services</Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0d1110] p-6 shadow-glow">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,197,142,0.28),transparent_30%)]" />
                  <div className="relative">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="text-xs uppercase tracking-[0.3em] text-secondary">Operations</div>
                      <div className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-300">Live</div>
                    </div>
                    <div className="mt-6 space-y-4">
                      {[
                        { label: 'Website Experience', value: '01', icon: 'W' },
                        { label: 'AI Workflow', value: '02', icon: 'AI' },
                        { label: 'Sales Automation', value: '03', icon: 'S' },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 font-semibold text-emerald-300">{item.icon}</div>
                            <div>
                              <div className="text-sm text-secondary">{item.label}</div>
                            </div>
                          </div>
                          <div className="text-xs uppercase tracking-[0.2em] text-muted">{item.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                      <div className="flex items-center justify-between text-sm text-secondary">
                        <span>System alignment</span>
                        <span className="text-emerald-300">92%</span>
                      </div>
                      <div className="mt-3 h-2 rounded-full bg-white/5">
                        <div className="h-2 w-[92%] rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Why Emrald"
              title="Technology should move your business forward."
              description="Your business doesn't need more disconnected tools. It needs technology that works together. Emrald builds digital experiences, AI solutions, automation and software around the way your business operates and grows."
            />
          </div>
        </section>

        <section className="section-shell border-t border-white/10 bg-[#090d0c]">
          <div className="container-shell">
            <SectionHeading
              eyebrow="What we build"
              title="What we build."
              description="From digital presence to intelligent automation, Emrald builds technology around real business needs."
            />
            <div className="mt-10">
              <ServicesGrid />
            </div>
          </div>
        </section>

        <section className="section-shell border-t border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Technology"
              title="Built with modern technology."
              description="A disciplined technology stack built for speed, stability and business growth."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {technologyStack.map((item) => (
                <div key={item} className="rounded-[22px] border border-white/10 bg-[#0d1110] p-5">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.04em] text-white">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell border-t border-white/10 bg-[#090d0c]">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Process"
              title="From idea to execution."
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
              {processSteps.map((step, index) => (
                <div key={step} className="rounded-[22px] border border-white/10 bg-[#0d1110] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.24em] text-muted">0{index + 1}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-semibold text-emerald-300">{index + 1}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.05em] text-white">{step}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell border-t border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Selected Work"
              title="Selected Work"
              description="A growing collection of digital products, systems and experiences built by Emrald Technologies."
            />
            <div className="mt-10 rounded-[26px] border border-dashed border-white/15 bg-[#0d1110] p-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10">
                <BriefcaseBusiness className="h-7 w-7 text-emerald-300" />
              </div>
              <h3 className="mt-6 font-display text-3xl font-semibold tracking-[-0.06em] text-white">Explore our selected work.</h3>
              <p className="mt-4 mx-auto max-w-2xl text-base text-secondary">Explore our case studies and see a selection of websites created for businesses across several industries.</p>
              <Button asChild variant="secondary" className="mt-6">
                <Link href="/work">
                  View case studies
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="section-shell border-t border-white/10 bg-[#090d0c]">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Built for ambitious businesses"
              title="Built for ambitious businesses."
              description="A growing network of businesses building what's next with Emrald."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="rounded-[20px] border border-white/10 bg-[#0d1110] p-6 text-center text-sm uppercase tracking-[0.24em] text-secondary">
                  Client {index + 1}
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-secondary">Client logos will be added here as the portfolio grows.</p>
          </div>
        </section>

        <section className="section-shell border-t border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Selected projects"
              title="A closer look at our work."
              description="Project highlights from the businesses and digital experiences featured in our case studies."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projectHighlights.map((project, index) => (
                <article
                  key={project.name}
                  className="rounded-[22px] border border-white/10 bg-[#0d1110] p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-300">{project.category}</span>
                    <span className="text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.04em] text-white">{project.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-secondary">{project.summary}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Button asChild variant="secondary">
                <Link href="/work">
                  View all case studies
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="section-shell border-t border-white/10 bg-[#090d0c]">
          <div className="container-shell">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="About"
                  title="We build technology that moves businesses forward."
                  description="Emrald Technologies is a technology company focused on building digital products, AI solutions, automation systems and software around real business needs."
                />
                <p className="mt-5 max-w-xl text-base leading-7 text-secondary">
                  We don't believe technology should exist simply because it can be built. It should make something simpler, faster, smarter or more scalable.
                </p>
                <div className="mt-8">
                  <Button asChild variant="secondary">
                    <Link href="/about">About Emrald</Link>
                  </Button>
                </div>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-[#0d1110] p-6 md:p-8">
                <div className="space-y-6">
                  {[
                    { icon: Workflow, title: 'Technology built around operations', text: 'Systems, software and digital experiences designed to support your business model.' },
                    { icon: Gauge, title: 'Clearer performance', text: 'Digital tools and workflows that help improve visibility and efficiency.' },
                    { icon: Sparkles, title: 'Growth-ready infrastructure', text: 'Automation and digital products built to scale with future demand.' },
                  ].map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300"><Icon className="h-4 w-4" /></div>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-[-0.04em] text-white">{title}</h3>
                        <p className="mt-2 text-sm leading-6 text-secondary">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell border-t border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Leadership"
              title="Meet the people behind Emrald."
              description="The founders shaping our work, vision, and relationships with the businesses we serve."
            />
            <div className="mt-10">
              <TeamProfiles />
            </div>
          </div>
        </section>

        <section className="section-shell border-t border-white/10 bg-[#090d0c]">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Insights"
              title="Ideas worth building on."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {articleCards.map((article, index) => (
                <article key={index} className="rounded-[22px] border border-white/10 bg-[#0d1110] p-5">
                  <span className="inline-flex rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-emerald-300">{article.category}</span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.05em] text-white">{article.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-secondary">{article.excerpt}</p>
                  <Link href={article.href} className="mt-5 inline-flex items-center gap-2 text-sm text-emerald-300 hover:text-emerald-200">Read more <ArrowRight className="h-4 w-4" /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
