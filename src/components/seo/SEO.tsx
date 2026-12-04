import React, { useEffect } from 'react';

const SITE_ORIGIN = window.location.origin;
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/brand/emrald-emblem-original.png`;

interface SEOProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertCanonical = (href: string) => {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  path,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  structuredData,
}) => {
  useEffect(() => {
    const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
    const brandedTitle = title.replace(/\s*\|\s*CircuitWave(?:\s+.*)?$/, ' | EMRALD TECHNOLOGIES');

    document.title = brandedTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', 'EMRALD TECHNOLOGIES');
    upsertMeta('property', 'og:title', brandedTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', image);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', brandedTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    const existingScript = document.getElementById('cw-structured-data');
    if (structuredData) {
      const script = existingScript || document.createElement('script');
      script.id = 'cw-structured-data';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      const ld = document.getElementById('cw-structured-data');
      if (ld) ld.remove();
    };
  }, [title, description, path, type, image, noIndex, structuredData]);

  return null;
};
