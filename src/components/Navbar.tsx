/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    const handleHashChange = () => setActiveHash(window.location.hash || '#home');
    // Call once to set initial hash, but let the IntersectionObserver take over for scrolling
    if (window.location.hash) handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    
    // Scroll spy logic
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveHash(`#${entry.target.id}`);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // IDs to observe based on our sections
    const sectionIds = ['home', 'kalari', 'ayurvedam', 'homestay', 'tourism', 'events', 'products'];
    
    // Small timeout to ensure DOM is fully rendered before observing
    setTimeout(() => {
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      });
    }, 100);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Kalari', href: '#kalari' },
    { name: 'Ayurvedam', href: '#ayurvedam' },
    { 
      name: 'Experiences', 
      href: '#experiences',
      sublinks: [
        { name: 'Homestay', href: '#homestay' },
        { name: 'Tourism', href: '#tourism' },
        { name: 'Events', href: '#events' },
      ]
    },
    { name: 'Products', href: '#products' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-surface/90 backdrop-blur-md border-b border-primary/10 py-3 shadow-sm' : 'bg-white/60 backdrop-blur-sm border-b border-primary/5 py-5'
      }`}
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src="/oglogo.jpg"
            alt="Dhanurveda Kalari Logo"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/30 group-hover:ring-primary transition-all duration-300"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl tracking-tight text-primary font-semibold">Dhanurveda</span>
            <span className="font-sans text-xs tracking-[0.18em] uppercase text-secondary font-medium">Kalari</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeHash === link.href || link.sublinks?.some(sub => activeHash === sub.href);
            return (
            <div 
              key={link.name} 
              className="relative group"
              onMouseEnter={() => link.sublinks && setActiveDropdown(link.name)}
              onMouseLeave={() => link.sublinks && setActiveDropdown(null)}
            >
              <a
                href={link.href}
                className={`flex items-center gap-1 transition-all text-sm font-semibold tracking-wider uppercase py-2 border-b-2 ${
                  isActive ? 'border-primary text-primary' : 'border-transparent text-on-surface/80 hover:text-primary'
                }`}
              >
                {link.name}
                {link.sublinks && <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />}
              </a>
              
              {/* Desktop Dropdown */}
              {link.sublinks && (
                <AnimatePresence>
                  {activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-48 bg-surface rounded-xl shadow-lg border border-primary/10 overflow-hidden"
                    >
                      {link.sublinks.map(sub => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          className={`block px-5 py-3 text-sm font-medium transition-colors ${
                            activeHash === sub.href 
                              ? 'bg-primary/20 text-primary font-bold' 
                              : 'text-on-surface/80 hover:bg-primary/5 hover:text-primary'
                          }`}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {sub.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          )})}
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-primary p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-surface border-b border-primary/10 md:hidden overflow-hidden"
          >
            <div className="flex flex-col py-6 px-margin-mobile gap-4">
              {navLinks.map((link) => {
                const isActive = activeHash === link.href || link.sublinks?.some(sub => activeHash === sub.href);
                return (
                <div key={link.name} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <a
                      href={link.href}
                      onClick={() => !link.sublinks && setIsOpen(false)}
                      className={`font-serif text-2xl py-2 flex-1 transition-all ${
                        isActive ? 'text-primary underline decoration-2 underline-offset-8' : 'text-on-surface/80'
                      }`}
                    >
                      {link.name}
                    </a>
                    {link.sublinks && (
                      <button 
                        onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                        className="p-2 text-primary"
                      >
                        <ChevronDown className={`w-6 h-6 transition-transform ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  
                  {/* Mobile Sublinks */}
                  {link.sublinks && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="flex flex-col gap-3 pl-4 border-l-2 border-primary/20 ml-2 mt-2 mb-4"
                    >
                      {link.sublinks.map(sub => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setIsOpen(false)}
                          className={`font-medium text-lg px-2 py-1 rounded-md transition-colors ${
                            activeHash === sub.href 
                              ? 'bg-primary/20 text-primary font-bold' 
                              : 'text-on-surface/80'
                          }`}
                        >
                          {sub.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              )})}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
