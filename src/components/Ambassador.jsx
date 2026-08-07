'use client';

import { motion } from 'framer-motion';

export default function Ambassador() {
  return (
    <section
      id="ambassadeur"
      className="py-24 lg:py-32 px-8 sm:px-12 lg:px-20 border-t border-sable-dark/30"
      style={{
        background: 'linear-gradient(to bottom, #FBF7F0 0%, #C2E8F2 78%, #EDE8E0 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_220px] gap-10 lg:gap-16 lg:items-center">

          {/* GAUCHE — photo gordon-3 */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="w-full max-w-[220px] mx-auto lg:mx-0"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-md bg-sable-dark/30">
              <img
                src="/partners/ambassadeur/gordon-3.jpg"
                alt="Gordon Sikora surfeur"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* MILIEU — texte */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-5"
          >
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise">
              Ambassadeur de la marque
            </p>

            <span className="inline-block self-start bg-turquoise text-white font-brand font-bold text-2xl sm:text-3xl rounded-full px-6 py-2.5 leading-tight">
              Gordon Sikora
            </span>

            <p className="text-[15px] text-anthracite-mid/60 italic leading-relaxed max-w-sm">
              [Description à venir]
            </p>

            <a
              href="tel:0641523938"
              className="inline-flex items-center gap-2 text-[13px] text-anthracite-mid/50 hover:text-anthracite-mid transition-colors w-fit"
            >
              {/* Icône téléphone */}
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.07 6.07l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              06 41 52 39 38
            </a>
          </motion.div>

          {/* DROITE — deux photos en quinconce */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col items-start gap-0 mx-auto lg:mx-0"
          >
            <div className="w-[200px] aspect-[3/4] overflow-hidden rounded-2xl shadow-md bg-sable-dark/30">
              <img
                src="/partners/ambassadeur/gordon-1.jpg"
                alt="Gordon Sikora, ambassadeur Mola Mola"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-[200px] aspect-[3/4] overflow-hidden rounded-2xl shadow-md bg-sable-dark/30 mt-[-60px] ml-8">
              <img
                src="/partners/ambassadeur/gordon-2.jpg"
                alt="Gordon Sikora en action"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
