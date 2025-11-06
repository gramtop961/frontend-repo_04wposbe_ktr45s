import React from 'react';
import SEO from './components/SEO.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-black selection:text-white">
      <SEO />
      {/* Skip link for accessibility */}
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:m-4 focus:rounded focus:bg-black focus:px-3 focus:py-2 focus:text-white">Skip to content</a>

      <header className="fixed inset-x-0 top-0 z-50 bg-white/60 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-semibold tracking-tight">My Portfolio</a>
          <div className="hidden gap-6 text-sm md:flex">
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#projects" className="hover:opacity-70">Projects</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </div>
        </nav>
      </header>

      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <footer className="border-t border-neutral-200 py-8">
        <div className="mx-auto max-w-6xl px-6 text-sm text-neutral-500">
          © {new Date().getFullYear()} My Portfolio. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
