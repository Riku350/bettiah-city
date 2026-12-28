import { useEffect } from 'react';
import { SITE_URL } from '../lib/utils';

interface SEOOptions {
  title: string;
  description: string;
  path?: string;
  jsonLd?: Record<string, any>;
}

export function useSEO({ title, description, path = '/', jsonLd }: SEOOptions) {
  useEffect(() => {
    const fullTitle = title.includes('BETTIAH CITY')
      ? title
      : `${title} | BETTIAH CITY – West Champaran Portal`;
    document.title = fullTitle;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    const canonicalUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
    setMeta('property', 'og:url', canonicalUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'bettiah-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify({ '@context': 'https://schema.org', ...jsonLd });
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, jsonLd]);
}
