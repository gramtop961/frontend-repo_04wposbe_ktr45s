import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'FastAPI',
  'MongoDB',
  'Framer Motion',
  'Accessibility',
];

const About = () => {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          About
        </motion.h2>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-neutral-700"
          >
            I am a creative developer focused on building elegant, performant, and accessible products. I blend a passion for photography with modern front-end engineering to craft experiences that feel effortless and delightful.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-sm font-medium tracking-wide text-neutral-500">Key Skills</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="rounded-full border border-neutral-200 px-3 py-1 text-sm text-neutral-800">
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
