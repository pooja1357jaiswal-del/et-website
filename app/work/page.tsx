import Image from 'next/image';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SectionHeading } from '@/components/ui/section-heading';

export const metadata = {
  title: 'Case Studies',
  description: 'Explore websites and digital experiences created for businesses across real estate, art, hospitality and more.',
};

const caseStudies = [
  {
    name: 'Shreeji Properties',
    category: 'Real estate',
    description: 'A polished property experience showcasing residential and commercial listings across Mumbai.',
    image: '/case-studies/shreeji-properties.webp',
    width: 1600,
    height: 772,
  },
  {
    name: 'Wedloom',
    category: 'Wedding films & events',
    description: 'A cinematic platform for showcasing wedding films, campaigns, and celebrations.',
    image: '/case-studies/wedloom.webp',
    width: 1600,
    height: 731,
  },
  {
    name: 'CanvaPort',
    category: 'Art marketplace',
    description: 'An online destination for discovering original works and independent Indian artists.',
    image: '/case-studies/canva-port.webp',
    width: 1602,
    height: 768,
  },
  {
    name: 'KP Properties',
    category: 'Property listings',
    description: 'A visual property catalogue featuring premium homes, villas, and investment listings.',
    image: '/case-studies/kp-properties.webp',
    width: 1600,
    height: 766,
  },
  {
    name: 'Krishna Furniture',
    category: 'Furniture & interiors',
    description: 'A service-led furniture website presenting custom pieces, kitchens, and interior finishes.',
    image: '/case-studies/krishna-furniture.webp',
    width: 1598,
    height: 768,
  },
  {
    name: 'Sanjeevani Dental Clinic',
    category: 'Healthcare',
    description: 'A refined clinic experience presenting dental services and appointment options.',
    image: '/case-studies/sanjeevani-dental-clinic.webp',
    width: 1600,
    height: 824,
  },
  {
    name: 'Vigneshwara Cafe',
    category: 'Restaurant',
    description: 'An inviting restaurant website celebrating South Indian flavours and dining.',
    image: '/case-studies/vigneshwara-cafe.webp',
    width: 1600,
    height: 768,
  },
];

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Selected Work"
              title="Digital experiences, made for real businesses."
              description="A selection of websites and digital experiences across real estate, arts, hospitality, healthcare, and more."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {caseStudies.map((study, index) => (
                <article
                  key={study.name}
                  className="overflow-hidden rounded-[26px] border border-white/10 bg-[#0d1110] transition-colors hover:border-emerald-500/40"
                >
                  <div className="aspect-[2/1] overflow-hidden bg-[#080b0a]">
                    <Image
                      src={study.image}
                      alt={`${study.name} website`}
                      width={study.width}
                      height={study.height}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={90}
                      className="block h-full w-full object-contain"
                    />
                  </div>
                  <div className="p-6 md:p-7">
                    <div className="flex items-center justify-between gap-4 text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                      <span>{study.category}</span>
                      <span className="text-muted">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.05em] text-white md:text-3xl">
                      {study.name}
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-secondary md:text-base">
                      {study.description}
                    </p>
                  </div>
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
