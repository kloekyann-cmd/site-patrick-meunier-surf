'use client';

import { motion } from 'framer-motion';

const reparations = [
  { titre: 'Déchirure néoprène',      delai: '1–2 j.' },
  { titre: 'Couture décousue',         delai: '1 j.'   },
  { titre: 'Fermeture éclair',         delai: '2–3 j.' },
  { titre: 'Genouillères',             delai: '1–2 j.' },
  { titre: 'Colmatage / étanchéité',   delai: '1 j.'   },
];

export default function WetsuitRepair() {
  return (
    <section id="combinaisons" className="py-32 lg:py-40 px-8 sm:px-12 lg:px-20 border-t border-sable-dark/30">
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

          {/* Colonne gauche : description + diagnostic + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:pr-14"
          >
            <h2 className="font-brand font-bold text-4xl sm:text-5xl text-anthracite leading-[1.15] mb-8">
              Réparation<br />Combinaisons
            </h2>
            <div className="mb-8">
              <p className="text-[14px] font-semibold text-anthracite mb-0.5">Quicksurf réparations</p>
              <p className="text-[13px] text-anthracite-mid mb-4">Kerfland</p>
              <a
                href="tel:0641523938"
                className="text-[17px] font-semibold text-turquoise hover:text-turquoise-dark transition-colors"
              >
                06 41 52 39 38
              </a>
            </div>
            <div className="p-5 bg-sable-mid">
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

          {/* Colonne droite : liste des réparations */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:pl-14 lg:border-l lg:border-sable-dark/30"
          >
            <ul className="divide-y divide-sable-dark/30">
              {reparations.map((r) => (
                <li key={r.titre} className="flex items-center justify-between py-4">
                  <span className="text-sm text-anthracite">{r.titre}</span>
                  <span className="text-xs text-anthracite-mid tabular-nums">{r.delai}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
