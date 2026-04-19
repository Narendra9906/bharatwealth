import { useEffect } from 'react';

export default function SEOHead({ title, description, path = '' }) {
  const siteName = 'BharatWealth';
  const baseUrl = 'https://bharatwealth.in';
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — India's Billionaire Tracker`;
  const fullDesc = description || "Track India's richest billionaires — live net worth, wealth comparisons, salary calculator, and more. Updated daily.";
  const canonical = `${baseUrl}${path}`;

  useEffect(() => {
    document.title = fullTitle;
    const setMeta = (name, content, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) { el = document.createElement('link'); el.setAttribute('rel', rel); document.head.appendChild(el); }
      el.setAttribute('href', href);
    };

    setMeta('description', fullDesc);
    setMeta('keywords', "India billionaires, richest Indians, Mukesh Ambani net worth, Gautam Adani net worth, Indian billionaire list 2025, billionaire tracker India");
    setMeta('robots', 'index, follow');
    setMeta('og:title', fullTitle, true);
    setMeta('og:description', fullDesc, true);
    setMeta('og:type', 'website', true);
    setMeta('og:url', canonical, true);
    setMeta('og:site_name', siteName, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', fullDesc);
    setLink('canonical', canonical);
  }, [fullTitle, fullDesc, canonical]);

  return null;
}
