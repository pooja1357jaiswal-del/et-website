import Image from 'next/image';

const leaders = [
  {
    name: 'Pooja Jaiswal',
    role: 'Founder & Chief Executive Officer',
    image: '/team/pooja-jaiswal.webp',
    linkedIn: 'https://www.linkedin.com/in/pooja-jaiswal-2806a1398?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  {
    name: 'Sandhya Jaiswal',
    role: 'Co-Founder & Head of Marketing',
    image: '/team/sandhya-jaiswal.webp',
    linkedIn: 'https://www.linkedin.com/in/sandhya-jaiswal-8a264b3b7/',
  },
];

export function TeamProfiles() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {leaders.map((leader) => (
        <article
          key={leader.name}
          className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0d1110]"
        >
          <Image
            src={leader.image}
            alt={`${leader.name}, ${leader.role}`}
            width={703}
            height={719}
            sizes="(max-width: 768px) 100vw, 50vw"
            quality={95}
            className="block h-auto w-full"
          />
          <a
            href={leader.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${leader.name}'s LinkedIn profile`}
            className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-emerald-400 hover:text-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.6 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
            </svg>
          </a>
        </article>
      ))}
    </div>
  );
}
