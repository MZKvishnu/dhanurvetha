/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';

interface ContentItem {
  tag: string;
  title: string;
  description: string;
  subtitle?: string;
  image?: string;
}

interface StickyScrollSectionProps {
  id: string;
  items: ContentItem[];
  images: string[];
  backgroundColor: string;
  reverse?: boolean;
}

export default function StickyScrollSection({ id, items, images, backgroundColor, reverse = false }: StickyScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Monitor intersection to find active text block
  useEffect(() => {
    const triggers = document.querySelectorAll(`.${id}-trigger`);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setActiveIndex(index);
          }
        });
      },
      {
        root: null,
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0.1
      }
    );

    triggers.forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, [id]);

  return (
    <section
      id={id}
      className={`relative flex flex-col md:flex-row ${reverse ? 'md:flex-row-reverse' : ''}`}
      style={{ backgroundColor }}
      ref={containerRef}
    >
      {/* Sticky Image Column */}
      <div className="w-full md:w-1/2 h-[40vh] md:h-screen sticky top-10 md:top-0 z-30 overflow-hidden">
        {/* Mobile background to prevent text showing through during image transitions */}
        <div className="absolute inset-0 md:hidden z-0" style={{ backgroundColor }} />

        <div className="relative z-10 w-full h-full">
          <AnimatePresence mode="wait">
            <motion.img
              key={images[activeIndex]}
              src={images[activeIndex]}
              alt={`Step ${activeIndex + 1}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
        </div>

        {/* Mobile: strong color overlay so text stays readable over the image */}
        <div className="absolute inset-0 md:hidden pointer-events-none" style={{ backgroundColor: 'inherit', opacity: 0.55 }} />
        <div className="absolute inset-0 bg-black/30 md:hidden pointer-events-none" />
      </div>

      {/* Scrolling Content Column */}
      <div className={`w-full md:w-1/2 px-margin-mobile md:px-margin-desktop py-16 md:py-32 space-y-16 md:space-y-32`}>
        {items.map((item, index) => (
          <div
            key={index}
            className={`${id}-trigger w-[90%] mx-auto md:mx-0`}
            data-index={index}
          >
            <motion.div
              initial={{ opacity: 0, x: reverse ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ margin: "-20%", once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20%", once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`font-semibold tracking-[0.2em] uppercase text-xs ${reverse ? 'text-secondary-fixed' : 'text-primary-fixed-dim'}`}
              >
                {item.tag}
              </motion.span>
              <motion.h3
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20%", once: true }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="font-serif text-3xl md:text-4xl text-white mt-3 mb-6 leading-tight"
              >
                {item.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20%", once: true }}
                transition={{ duration: 0.6, delay: 0.38 }}
                className={`text-base md:text-lg leading-relaxed ${reverse ? 'text-white/70' : 'text-white/80'}`}
              >
                {item.description}
              </motion.p>
              {item.subtitle && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-20%", once: true }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="mt-4 font-bold text-sm md:text-base text-white/90 tracking-wide"
                >
                  {item.subtitle}
                </motion.p>
              )}
              {item.image && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ margin: "-20%", once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mt-8 w-[60%]  overflow-hidden shadow-lg border border-white/10"
                >
                  <img src={item.image} alt={item.title} className="w-full h-auto object-cover max-h-[300px]" />
                </motion.div>
              )}
            </motion.div>
          </div>
        ))}
        {/* Spacer for bottom scroll room */}
        <div className="h-16 md:h-24" />
      </div>
    </section>
  );
}
