'use client';

import { motion } from 'framer-motion';

const sectionAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  viewport: { once: true, margin: '-80px' },
};

export default function Thanks() {
  return (
    <section id="remerciements" className="py-32 lg:py-40 px-8 sm:px-12 lg:px-20 border-t border-sable-dark/30">
      <div className="max-w-7xl mx-auto">

        <motion.div {...sectionAnim} className="mb-12">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-4">
            Gratitude
          </p>
          <h2 className="font-brand font-bold text-4xl sm:text-5xl text-anthracite leading-[1.15]">
            Remerciements
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-anthracite-mid/60 italic text-[15px] mb-12"
        >
          [Description à venir]
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-5"
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="aspect-square border border-sable-dark/40 bg-sable-mid"
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
