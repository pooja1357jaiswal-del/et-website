import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { SectionHeading } from '@/components/ui/section-heading';
import { TeamProfiles } from '@/components/team-profiles';

export const metadata = {
  title: 'Team',
  description: 'Meet the founders building Emrald Technologies.',
};

export default function TeamPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="section-shell border-b border-white/10">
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
      </main>
      <SiteFooter />
    </>
  );
}
