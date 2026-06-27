/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Products() {
  return (
    <section id="products" className="py-32 px-margin-mobile md:px-margin-desktop bg-surface">
      <div className="max-w-container-max mx-auto flex flex-col gap-16">
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-end justify-between">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-secondary font-semibold tracking-widest uppercase text-sm block mb-3"
            >
              Products
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-primary mb-6"
            >
              The essence of  <br className="hidden md:block" /> Ayurveda
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-on-surface-variant leading-relaxed"
            >
              Formulated using ancient palm-leaf manuscripts and verified through modern biochemical standards. Each bottle contains the essence of pure Kerala botanicals, sustainably sourced and meticulously processed.
            </motion.p>
          </div>
         
        </div>

        <div className="grid grid-cols-4 gap-4 md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="col-span-1 aspect-square glass-panel rounded-2xl overflow-hidden p-2 md:p-3"
          >
            <img
              alt="Ayurvedic Oil"
              className="w-full h-full object-cover rounded-xl"
              src="/pdt.jpg"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="col-span-1 aspect-square glass-panel rounded-2xl overflow-hidden p-2 md:p-3"
          >
            <img
              alt="Herbal Paste"
              className="w-full h-full object-cover rounded-xl"
              src="/pdt1.jpg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="col-span-1 aspect-square glass-panel rounded-2xl overflow-hidden p-2 md:p-3"
          >
            <img
              alt="Ayurvedic Soap"
              className="w-full h-full object-cover rounded-xl"
              src="/pdt2.jpg"
            />
          </motion.div>
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="col-span-1 aspect-square glass-panel rounded-2xl overflow-hidden p-2 md:p-3"
          >
            <img
              alt="Ayurvedic Oil"
              className="w-full h-full object-cover rounded-xl"
              src="/pdt3.jpg"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
