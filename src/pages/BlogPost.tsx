import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, Home as HomeIcon, User } from 'lucide-react';
import { blogPostsList } from '../data/blogData';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { Badge } from '../components/ui/Badge';
import { CTASection } from '../components/sections/CTASection';
import { SEO } from '../components/seo/SEO';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPostsList.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = blogPostsList
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const aMatch = a.category === post.category ? 1 : 0;
      const bMatch = b.category === post.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  return (
    <div>
      <SEO
        title={`${post.title} | Emrald Technologies Blog`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          author: {
            '@type': 'Organization',
            name: post.author.name,
          },
          publisher: {
            '@type': 'Organization',
            name: 'Emrald Technologies',
            url: 'https://emraldtechnologies.vercel.app',
          },
          mainEntityOfPage: `https://emraldtechnologies.vercel.app/blog/${post.slug}`,
        }}
      />
      <section className="cw-page-hero">
        <Container size="narrow" style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.category}</span>
          </nav>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <Badge variant="green">{post.category}</Badge>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.85rem', color: '#050505', fontWeight: 600 }}>
              <Calendar size={14} aria-hidden="true" /> {post.date}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.85rem', color: '#050505', fontWeight: 600 }}>
              <Clock size={14} aria-hidden="true" /> {post.readTime}
            </span>
          </div>

          <h1 className="font-h1" style={{ marginBottom: 18 }}>
            {post.title}
          </h1>

          <p className="font-body-large" style={{ color: '#050505', marginBottom: 22 }}>
            {post.excerpt}
          </p>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 999, background: 'rgba(255, 255, 255, 0.72)', border: '1px solid rgba(119, 119, 119, 0.25)' }}>
            <User size={16} color="#050505" aria-hidden="true" />
            <span style={{ fontSize: '0.88rem', color: '#050505', fontWeight: 700 }}>{post.author.name}</span>
            <span style={{ fontSize: '0.82rem', color: '#050505' }}>• {post.author.role}</span>
          </div>
        </Container>
      </section>

      <Section containerSize="narrow">
        <article style={{ display: 'grid', gap: 28 }}>
          <p style={{ fontSize: '1.12rem', lineHeight: 1.78, color: '#050505', fontWeight: 500 }}>
            {post.content.intro}
          </p>

          {post.content.sections.map((section) => (
            <section key={section.heading} style={{ display: 'grid', gap: 14 }}>
              <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)', fontWeight: 780, color: '#050505', letterSpacing: '-0.025em', lineHeight: 1.25 }}>
                {section.heading}
              </h2>
              {section.paragraphs.map((para, idx) => (
                <p key={idx} style={{ fontSize: '1.02rem', lineHeight: 1.78, color: '#050505', margin: 0 }}>
                  {para}
                </p>
              ))}
              {section.keyPoints && section.keyPoints.length > 0 && (
                <ul
                  style={{
                    listStyle: 'none',
                    padding: '18px 20px',
                    borderRadius: 16,
                    background: '#FFFFFF',
                    border: '1px solid #D9D9D9',
                    display: 'grid',
                    gap: 10,
                    marginTop: 4,
                  }}
                >
                  {section.keyPoints.map((kp) => (
                    <li key={kp} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: '#050505', fontSize: '0.96rem', fontWeight: 550 }}>
                      <CheckCircle2 size={17} color="#050505" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Takeaways Box */}
          <aside
            style={{
              padding: '26px',
              borderRadius: 20,
              background: '#FFFFFF',
              border: '1px solid #D9D9D9',
            }}
          >
            <p className="font-eyebrow" style={{ marginBottom: 10 }}>Key Takeaways</p>
            <ul style={{ listStyle: 'none', display: 'grid', gap: 10 }}>
              {post.content.takeaways.map((tk) => (
                <li key={tk} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: '#050505', fontSize: '0.96rem', fontWeight: 600 }}>
                  <CheckCircle2 size={18} color="#050505" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                  <span>{tk}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, paddingTop: 12, borderTop: '1px solid #D9D9D9' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#050505', marginRight: 4 }}>Tags:</span>
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>

          <div>
            <Link to="/blog" style={{ color: '#050505', fontWeight: 750, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <ArrowLeft size={16} aria-hidden="true" /> Back to All Articles
            </Link>
          </div>
        </article>
      </Section>

      {/* Related Articles */}
      <Section warmBackground>
        <div style={{ marginBottom: 24 }}>
          <p className="font-eyebrow" style={{ marginBottom: 6 }}>Keep Reading</p>
          <h2 className="font-h3" style={{ fontSize: '1.55rem' }}>Related Insights &amp; Playbooks</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
          {relatedPosts.map((rel) => (
            <article key={rel.id} className="cw-surface-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <Badge variant="green">{rel.category}</Badge>
                <h3 style={{ fontSize: '1.14rem', fontWeight: 760, color: '#050505', lineHeight: 1.38, margin: '12px 0 8px' }}>
                  <Link to={`/blog/${rel.slug}`} style={{ color: 'inherit' }}>{rel.title}</Link>
                </h3>
                <p style={{ color: '#050505', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 16 }}>
                  {rel.excerpt}
                </p>
              </div>
              <Link to={`/blog/${rel.slug}`} style={{ color: '#050505', fontWeight: 750, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Read Article <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <CTASection />
    </div>
  );
};
