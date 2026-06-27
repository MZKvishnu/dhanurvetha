/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const images = [
  '/dv-home2.jpg',
  '/gorukulam.jpg',
  '/gorukulam1.jpg',
  '/gkl1.jpg',
  '/dv-home1.jpg'
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative w-full flex flex-col md:block mt-20 md:mt-20 bg-black">
      {/* Image Container */}
      <div className="relative w-full h-[50svh] md:absolute md:inset-0 md:h-[90vh] overflow-hidden shrink-0 bg-black">
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20" />
        <AnimatePresence>
          {images.map((img, index) => (
            index === currentIndex && (
              <motion.img
                key={img}
                src={img}
                alt={`Hero image ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover object-top md:scale-105 z-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            )
          ))}
        </AnimatePresence>
      </div>

      {/* Content Container */}
      <div className="relative z-20 flex flex-col items-center justify-center md:justify-end text-center px-margin-mobile w-full bg-[#0a0a0a] md:bg-transparent py-16 md:py-0 md:pb-32 md:h-[85vh]">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl text-white drop-shadow-2xl mb-6 max-w-4xl mx-auto leading-[1.1]"
        >
          Danurvedam Gurukulam
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto font-light tracking-wide mb-10"
        >
          Kalari  &  Ayurvedam
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="#kalari"
            className="inline-block bg-[#B04637] text-white px-10 py-4 rounded-lg font-semibold tracking-wider uppercase  hover:text-black transition-all active:scale-95"
          >
            DISCOVER MORE
          </a>
        </motion.div>
      </div>
    </section>
  );
}
