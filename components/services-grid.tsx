import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/site';

export function ServicesGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <Link
          key={service.id}
          href={service.href}
          className="group rounded-[22px] border border-white/10 bg-[#0d1110] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-glow"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
              <ArrowUpRight className="h-4 w-4" />
            </div>
            <div className="text-xs uppercase tracking-[0.22em] text-muted">0{services.indexOf(service) + 1}</div>
          </div>
          <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.05em] text-white">{service.title}</h3>
          <p className="mt-3 text-sm leading-6 text-secondary">{service.description}</p>
          <ul className="mt-5 space-y-2 text-sm text-secondary">
            {service.subServices.slice(0, 3).map((subservice) => (
              <li key={subservice} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {subservice}
              </li>
            ))}
          </ul>
        </Link>
      ))}
    </div>
  );
}
