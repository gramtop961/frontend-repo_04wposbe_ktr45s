import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  const [status, setStatus] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    // This demo uses mailto for simplicity; replace with your backend endpoint if needed
    const form = new FormData(e.currentTarget);
    const name = form.get('name');
    const email = form.get('email');
    const message = form.get('message');

    const mailto = `mailto:you@example.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(`Email: ${email}\n\n${message}`)}`;
    window.location.href = mailto;

    setTimeout(() => setStatus(''), 1200);
  };

  return (
    <section id="contact" className="relative border-t border-neutral-200 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Get in touch
        </motion.h2>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-4">
              <label className="text-sm text-neutral-700">
                Name
                <input name="name" required className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 outline-none ring-0 focus:border-neutral-400" />
              </label>
              <label className="text-sm text-neutral-700">
                Email
                <input type="email" name="email" required className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2 outline-none ring-0 focus:border-neutral-400" />
              </label>
              <label className="text-sm text-neutral-700">
                Message
                <textarea name="message" rows="5" required className="mt-1 w-full resize-none rounded-md border border-neutral-300 px-3 py-2 outline-none ring-0 focus:border-neutral-400"></textarea>
              </label>
              <button type="submit" className="mt-2 inline-flex items-center justify-center rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800">
                Send Message
              </button>
              {status && <p className="text-sm text-neutral-500">{status}</p>}
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-between"
          >
            <p className="text-neutral-700">
              I’m open to freelance work, collaborations, and new opportunities. Drop a line and I’ll get back to you soon.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="mailto:you@example.com" className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-50">
                <Mail className="h-4 w-4" /> Email
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-50">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-50">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>

            <div className="mt-10 grid gap-6">
              <div>
                <h3 className="text-sm font-medium tracking-wide text-neutral-500">Work Experience</h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                  <li>
                    <span className="font-medium">Senior Frontend Developer</span> — Creative Studio (2022–Present)
                  </li>
                  <li>
                    <span className="font-medium">Frontend Engineer</span> — Tech Startup (2020–2022)
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium tracking-wide text-neutral-500">Education</h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                  <li>
                    B.Sc. in Computer Science — 2016–2020
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
