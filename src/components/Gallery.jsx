'use client';

import { motion } from 'framer-motion';

const planches = [
  { label: 'Shortboard',   src: null, couleur: 'D8D0C4/9C9490' },
  { label: 'Fish',         src: null, couleur: 'C4D4D0/7A9490' },
  { label: 'Longboard',    src: '/gallery/board-longboard-turquoise.jpg', couleur: null },
  { label: 'Mid-length',   src: null, couleur: 'C8D0C4/7A8A72' },
  { label: 'Groveler',     src: null, couleur: 'C4CAD4/728090' },
  { label: 'SUP',          src: '/gallery/board-red-sup.jpg', couleur: null },
];

const sectionAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  viewport: { once: true, margin: '-80px' },
};

export default function Gallery() {
  return (
    <section id="galerie" className="py-32 lg:py-40 px-8 sm:px-12 lg:px-20 bg-sable-mid">
      <div className="max-w-7xl mx-auto">

        <motion.div {...sectionAnim} className="mb-16">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-4">
            Créations
          </p>
          <h2 className="font-display text-5xl sm:text-6xl font-bold text-anthracite leading-[1.15]">
            Galerie
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6"
        >
          {planches.map((p, i) => (
            <div key={i} className="group cursor-pointer">

              {/* Image container */}
              <div className="aspect-[1/3] overflow-hidden bg-sable-dark/20 relative mb-3">
                <img
                  src={p.src ?? `https://placehold.co/600x900/${p.couleur}?text=`}
                  alt={p.label}
                  className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                {/* Overlay — desktop hover only */}
                <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-anthracite/75 via-anthracite/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-end pb-5 px-4">
                  <p className="font-display text-xl font-bold text-sable tracking-tight">
                    {p.label}
                  </p>
                </div>
              </div>

              {/* Label below — always visible on mobile, visible on desktop too */}
              <p className="text-sm font-medium text-anthracite group-hover:text-turquoise transition-colors duration-300">
                {p.label}
              </p>
              <p className="text-[11px] text-anthracite-mid/50 italic mt-0.5">[Détails à venir]</p>

            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
