'use client';

import { motion } from 'framer-motion';

export default function Ambassador() {
  return (
    <section id="ambassadeur" className="py-24 lg:py-32 px-8 sm:px-12 lg:px-20 bg-sable-mid border-t border-sable-dark/30">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: '-80px' }}
          className="mb-12"
        >
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-4">
            Ambassadeur de la marque
          </p>
          <h2 className="font-brand font-bold text-4xl sm:text-5xl text-anthracite leading-[1.15]">
            Gordon Sikora
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5 lg:gap-8 max-w-2xl">
          {[
            { slug: 'gordon-1', alt: 'Gordon Sikora, ambassadeur Mola Mola' },
            { slug: 'gordon-2', alt: 'Gordon Sikora en action' },
          ].map(({ slug, alt }, i) => (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              viewport={{ once: true, margin: '-80px' }}
              className="aspect-[3/4] overflow-hidden bg-sable-dark/30"
            >
              <img
                src={`/partners/ambassadeur/${slug}.jpg`}
                alt={alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mt-10 text-anthracite-mid/60 italic text-[15px] leading-relaxed max-w-xl"
        >
          [Description à venir]
        </motion.p>

      </div>
    </section>
  );
}
