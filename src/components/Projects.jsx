import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Minimal Photo Gallery',
    description: 'A lightning-fast gallery with masonry layout and lazy loading.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop',
    github: 'https://github.com/',
    demo: 'https://example.com/',
    tags: ['React', 'Tailwind', 'Vite'],
  },
  {
    title: 'Creative Portfolio CMS',
    description: 'Headless CMS powered portfolio with dynamic content and SEO.',
    image: 'https://images.unsplash.com/photo-1519452575417-564c1401ecc0?q=80&w=1600&auto=format&fit=crop',
    github: 'https://github.com/',
    demo: 'https://example.com/',
    tags: ['Next.js', 'Framer Motion'],
  },
  {
    title: 'Lens AI Tools',
    description: 'A toolkit for photographers: auto-tagging, curation, and export.',
    image: 'https://images.unsplash.com/photo-1588419344934-13f50aa8fc5f?ixid=M3w3OTkxMTl8MHwxfHNlYXJjaHwxfHxMZW5zJTIwQUklMjBUb29sc3xlbnwwfDB8fHwxNzYyNDU5MDE0fDA&ixlib=rb-4.1.0&w=1600&auto=format&fit=crop&q=80',
    github: 'https://github.com/',
    demo: 'https://example.com/',
    tags: ['Python', 'FastAPI', 'MongoDB'],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative border-t border-neutral-200 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Selected Projects
        </motion.h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs text-neutral-700">{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-4 text-sm">
                  <a href={p.github} className="inline-flex items-center gap-1 hover:opacity-80" target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4" /> Code
                  </a>
                  <a href={p.demo} className="inline-flex items-center gap-1 hover:opacity-80" target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" /> Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
