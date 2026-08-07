'use client';

import { motion } from 'framer-motion';

const processus = ['Consultation', 'Shaping', 'Stratification', 'Livraison'];

const reparations = [
  { titre: 'Dings & impacts',    delai: '1–3 j.' },
  { titre: 'Délaminage',         delai: '3–7 j.' },
  { titre: 'Ailerons & fin box', delai: '1–2 j.' },
  { titre: 'Leash plug',         delai: '1 j.'   },
  { titre: 'Résinage complet',   delai: '5–10 j.' },
];

export default function Shaping() {
  return (
    <section id="services" className="py-32 lg:py-40 px-8 sm:px-12 lg:px-20 border-t border-sable-dark/30">
      <div className="max-w-7xl mx-auto">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-16"
        >
          Savoir-faire
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-0">

          {/* Colonne gauche : Sur mesure */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:pr-14"
          >
            <h2 className="font-brand font-bold text-4xl sm:text-5xl text-anthracite leading-[1.15] mb-8">
              Sur mesure
            </h2>
            <p className="text-anthracite-mid/60 italic text-[15px] mb-10">
              [Description à venir]
            </p>
            <ol className="space-y-5">
              {processus.map((step, i) => (
                <li key={i} className="flex items-baseline gap-5">
                  <span className="font-display text-xs font-bold text-turquoise w-5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[13px] text-anthracite/75">{step}</span>
                </li>
              ))}
            </ol>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 mt-10 text-xs font-semibold tracking-widest uppercase text-turquoise hover:text-turquoise-dark transition-colors"
            >
              Commander une planche →
            </a>
          </motion.div>

          {/* Colonne droite : Réparation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:pl-14 lg:border-l lg:border-sable-dark/30"
          >
            <h2 className="font-brand font-bold text-4xl sm:text-5xl text-anthracite leading-[1.15] mb-8">
              Réparation
            </h2>
            <p className="text-anthracite-mid/60 italic text-[15px] mb-10">
              [Description à venir]
            </p>
            <ul className="divide-y divide-sable-dark/30">
              {reparations.map((r) => (
                <li key={r.titre} className="flex items-center justify-between py-4">
                  <span className="text-sm text-anthracite">{r.titre}</span>
                  <span className="text-xs text-anthracite-mid tabular-nums">{r.delai}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-5 bg-sable-mid">
              <p className="text-[13px] font-semibold text-anthracite">
                Diagnostic gratuit · Sur devis
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 mt-6 text-xs font-semibold tracking-widest uppercase text-turquoise hover:text-turquoise-dark transition-colors"
            >
              Demander un devis →
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
