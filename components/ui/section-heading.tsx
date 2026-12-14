type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <div className="eyebrow mb-5">{eyebrow}</div> : null}
      <h2 className="font-display text-4xl font-semibold tracking-[-0.06em] text-white md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-secondary md:text-lg">{description}</p> : null}
    </div>
  );
}
