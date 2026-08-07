'use client';

import { motion } from 'framer-motion';

const reparations = [
  'Déchirure néoprène',
  'Couture décousue',
  'Fermeture éclair',
  'Genouillères',
  'Colmatage / étanchéité',
];

export default function Ambassador() {
  return (
    <section
      id="ambassadeur"
      className="py-24 lg:py-32 px-8 sm:px-12 lg:px-20 border-t border-sable-dark/30"
      style={{
        background: 'linear-gradient(to bottom, #FBF7F0 0%, #C2E8F2 78%, #EDE8E0 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">

        {/* EN-TÊTE — pleine largeur, aligné à gauche */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col gap-4"
        >
          <p className="text-base md:text-lg font-medium tracking-[0.3em] uppercase text-turquoise">
            Ambassadeur de la marque
          </p>

          <span className="inline-block self-start bg-turquoise text-white font-brand font-bold text-3xl sm:text-4xl rounded-full px-7 py-3 leading-tight">
            Gordon Sikora
          </span>

          <span className="inline-block self-start border border-turquoise text-anthracite text-sm font-medium rounded-full px-4 py-1.5">
            Réparation de combinaisons
          </span>

          <p className="text-[14px] text-anthracite-mid leading-relaxed max-w-sm">
            Ambassadeur de la marque Mola Mola, Gordon partage la passion du surf et de l'océan. Basé à Kerfland, il assure aussi la réparation des combinaisons via Quicksurf réparations.
          </p>

          <a
            href="tel:0641523938"
            className="inline-flex items-center gap-2.5 text-base text-turquoise hover:text-turquoise-dark transition-colors w-fit font-medium"
          >
            <svg
              width="16"
              height="16"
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

        {/* RANGÉE PHOTOS — gauche seule, droite deux côte à côte */}
        <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 items-start">

          {/* Photo gauche — gordon-3 */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="w-full max-w-[260px] shrink-0"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-md bg-sable-dark/30">
              <img
                src="/partners/ambassadeur/gordon-3.jpg"
                alt="Gordon Sikora surfeur"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Photos droite — gordon-1 et gordon-2 côte à côte */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-row gap-4"
          >
            <div className="w-[240px] shrink-0 aspect-[3/4] overflow-hidden rounded-2xl shadow-md bg-sable-dark/30">
              <img
                src="/partners/ambassadeur/gordon-1.jpg"
                alt="Gordon Sikora, ambassadeur Mola Mola"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-[280px] shrink-0 aspect-[3/4] overflow-hidden rounded-2xl shadow-md">
              <img
                src="/partners/ambassadeur/gordon-2.jpg"
                alt="Gordon Sikora en action"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

        </div>

        {/* RÉPARATION COMBINAISONS */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: '-80px' }}
          className="border-t border-sable-dark/30 pt-12"
        >
          <h3 className="font-brand font-bold text-xl sm:text-2xl text-anthracite mb-3">
            Réparation de combinaisons
          </h3>
          <p className="text-[14px] text-anthracite-mid leading-relaxed max-w-xl mb-8">
            Gordon répare aussi les combinaisons — déchirures, coutures, fermetures, étanchéité.
          </p>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-0">

            {/* Gauche : description + diagnostic + CTA */}
            <div className="lg:pr-14">
              <div className="mb-6">
                <p className="text-[14px] font-semibold text-anthracite mb-0.5">Quicksurf réparations</p>
                <p className="text-[13px] text-anthracite-mid">Kerfland</p>
              </div>
              <div className="p-5 bg-sable-mid/60">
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
            </div>

            {/* Droite : liste des réparations */}
            <div className="lg:pl-14 lg:border-l lg:border-sable-dark/30">
              <ul className="divide-y divide-sable-dark/30">
                {reparations.map((r) => (
                  <li key={r} className="py-4">
                    <span className="text-sm text-anthracite">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
