import Link from 'next/link';
import { navItems } from '@/data/site';

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/emrald-technologies/',
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.6 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/emrald_technologies?evlk=cHgwOHRhNWg3OHpl',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1" />
      </>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: (
      <path d="M13.2 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6V10H6.5v3h2.8v8h3.9z" />
    ),
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/PoojaJaisw47814',
    icon: (
      <path d="M18.9 2.5H22l-6.8 7.8L23.2 21h-6.3L12 14.7 6.5 21H3.4l7.2-8.3L2.8 2.5h6.5l4.4 5.8zm-1.1 16.7h1.7L8.3 4.2H6.5z" />
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@emraldtechnologies?si=mIxArjzk5cgBe0mq',
    icon: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#070909]">
      <div className="container-shell py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="font-display text-2xl font-semibold tracking-[-0.06em] text-white">EMRALD TECHNOLOGIES</div>
            <p className="mt-3 max-w-md text-base text-secondary">Build. Automate. Scale.</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.24em] text-muted">Navigate</p>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-secondary transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.24em] text-muted">Social</p>
              <ul className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit Emrald Technologies on ${social.label}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-secondary transition-colors hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                        {social.icon}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.24em] text-muted">Contact</p>
              <Link href="/contact" className="text-sm text-secondary transition-colors hover:text-white">
                Start a Conversation
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-muted">
          © 2026 Emrald Technologies
        </div>
      </div>
    </footer>
  );
}
