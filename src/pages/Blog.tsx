import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Home as HomeIcon, Search } from 'lucide-react';
import { blogPostsList } from '../data/blogData';
import { Container } from '../components/layout/Container';
import { Section } from '../components/layout/Section';
import { Badge } from '../components/ui/Badge';
import { CTASection } from '../components/sections/CTASection';
import { SEO } from '../components/seo/SEO';

export const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(blogPostsList.map((post) => post.category)))],
    [],
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return blogPostsList.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      <SEO
        title="Expert Insights & Growth Guides | Emrald Technologies Blog"
        description="Practical guides for Indian businesses on speed-to-lead, WhatsApp chatbots, custom ERP systems, website pricing, and performance marketing."
        path="/blog"
      />
      <section className="cw-page-hero" style={{ backgroundImage: "url('/images/blog/editorial-tech.jpg')" }}>
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <nav className="cw-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={15} aria-hidden="true" />Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Blog</span>
          </nav>

          <div style={{ maxWidth: '860px' }}>
            <p className="font-eyebrow" style={{ marginBottom: 14 }}>Expert Insights</p>
            <h1 className="font-display" style={{ marginBottom: 18 }}>
              Playbooks on <span style={{ color: '#050505' }}>AI Automation, CRM &amp; Growth</span>
            </h1>
            <p className="font-body-large" style={{ color: '#050505', maxWidth: '730px' }}>
              Practical guides for Indian businesses on speed-to-lead, WhatsApp chatbots, custom ERP systems,
              website pricing, and performance marketing.
            </p>
          </div>
        </Container>
      </section>

      <Section warmBackground>
        {/* Search & Category Filters */}
        <div style={{ display: 'grid', gap: 18, marginBottom: 34 }}>
          <div style={{ position: 'relative', maxWidth: 440 }}>
            <Search
              size={18}
              aria-hidden="true"
              style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#050505' }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, or keywords..."
              aria-label="Search blog articles"
              style={{
                width: '100%',
                padding: '13px 16px 13px 44px',
                borderRadius: '999px',
                border: '1px solid #D9D9D9',
                background: '#ffffff',
                color: '#050505',
                fontSize: '0.95rem',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="group" aria-label="Filter articles by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '8px 15px',
                    borderRadius: '999px',
                    border: active ? '1px solid #171717' : '1px solid #D9D9D9',
                    background: active ? '#050505' : '#ffffff',
                    color: active ? '#ffffff' : '#777777',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="cw-surface-card" style={{ padding: '42px 24px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.25rem', color: '#050505', marginBottom: 8 }}>No matching articles found</h2>
            <p style={{ color: '#050505', marginBottom: 18 }}>
              Try clearing your search or selecting &ldquo;All&rdquo; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                border: 0,
                background: '#050505',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '22px',
            }}
          >
            {filteredPosts.map((post, idx) => {
              const coverMap = [
                '/images/blog/editorial-tech.jpg',
                '/images/services/ai-systems.jpg',
                '/images/services/web-engineering.jpg',
                '/images/about/about-studio.jpg',
              ];
              const coverSrc = coverMap[idx % coverMap.length];
              return (
              <article
                key={post.id}
                className="cw-surface-card"
                style={{
                  padding: '0',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', borderBottom: '1px solid #EAEAEA' }}>
                    <img
                      src={coverSrc}
                      alt={post.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      loading="lazy"
                    />
                  </div>
                  <div style={{ padding: '22px 24px 0' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <Badge variant="green">{post.category}</Badge>
                    <span style={{ fontSize: '0.8rem', color: '#050505', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.24rem', fontWeight: 780, color: '#050505', lineHeight: 1.35, marginBottom: 10 }}>
                    <Link to={`/blog/${post.slug}`} style={{ color: 'inherit' }}>
                      {post.title}
                    </Link>
                  </h2>

                  <p style={{ color: '#050505', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: 18 }}>
                    {post.excerpt}
                  </p>
                  </div>
                </div>

                <div
                  style={{
                    margin: '0 24px 22px',
                    paddingTop: 14,
                    borderTop: '1px solid #D9D9D9',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: '#050505', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Calendar size={13} aria-hidden="true" /> {post.date}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    style={{
                      color: '#008f5b',
                      fontWeight: 750,
                      fontSize: '0.9rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    Read Article <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
              );
            })}
          </div>
        )}
      </Section>

      <CTASection />
    </div>
  );
};
