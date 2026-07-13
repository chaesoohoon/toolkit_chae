import { useEffect } from 'react';
import { brand } from '../data/siteConfig.js';

export default function PageMeta({ title, description = brand.description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${brand.name}` : brand.name;
    document.title = fullTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (metaDescription) metaDescription.setAttribute('content', description);
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);
    if (ogDescription) ogDescription.setAttribute('content', description);
  }, [description, title]);

  return null;
}
