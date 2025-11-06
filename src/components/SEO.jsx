import { useEffect } from 'react';

const SEO = ({ title = 'Portfolio — Creative Developer & Photographer', description = 'Minimalist, elegant, and responsive portfolio showcasing projects, photography, and contact information. Built with React, Tailwind CSS, and Framer Motion.' }) => {
  useEffect(() => {
    if (title) document.title = title;

    const ensureMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    ensureMeta('description', description);

    // Basic Open Graph
    const ensureOg = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    ensureOg('og:title', title);
    ensureOg('og:description', description);
    ensureOg('og:type', 'website');
  }, [title, description]);

  return null;
};

export default SEO;
