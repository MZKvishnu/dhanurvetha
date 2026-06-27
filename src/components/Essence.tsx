/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Essence() {
  return (
    <section className="py-32 px-margin-mobile md:px-margin-desktop bg-surface container-max mx-auto">
      <div className="max-w-3xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-secondary font-semibold tracking-[0.2em] uppercase text-sm block mb-4"
        >
          Overview
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary mb-8 leading-tight"
        >
          Kalaripayattu<br className="hidden md:block" />
          &<br />
          Ayurvedic Treatment
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-2xl mx-auto"
        >
          At our Dhanurveda Gurukulam, we preserve the ancient tradition of Kalaripayattu through authentic training and practice.
          We provide traditional Kalari massage therapies and Ayurvedic treatments for healing and wellness.
          Our Ayurveda center offers a comprehensive range of Ayurvedic treatments. Please get in touch with us to learn more about our services.
          Experience the harmony of strength, health, and spirituality in a peaceful traditional environment.
        </motion.p>
      </div>
    </section>
  );
}
