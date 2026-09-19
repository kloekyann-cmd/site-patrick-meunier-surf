'use client';

import { motion } from 'framer-motion';

const etapes = [
  { src: '/atelier/atelier-1-poncage.jpg',       alt: "Ponçage d'une planche de surf dans l'atelier Mola Mola à Plomeur, Finistère",                label: 'Ponçage' },
  { src: '/atelier/atelier-2-pad-dessus.jpg',     alt: "Pose du pad sur une planche de surf shapée par Mola Mola, atelier Penmarc'h",                label: 'Pose du pad' },
  { src: '/atelier/atelier-3-planche-grise.jpg',  alt: "Planche de surf en cours de shaping chez Mola Mola, artisan-shaper à Penmarc'h, Finistère",  label: 'Shaping' },
  { src: '/atelier/atelier-4-plan-technique.jpg', alt: "Plan technique d'un shape de planche de surf sur mesure, atelier Mola Mola Finistère",        label: 'Plan technique' },
  { src: '/atelier/atelier-poncage-planche.jpg',  alt: "Patrick ponçant une planche de surf au flex dans l'atelier Mola Mola à Plomeur, Finistère",   label: 'Ponçage flex' },
  { src: '/atelier/atelier-patrick-resine.jpg',   alt: "Portrait de Patrick préparant la résine dans l'atelier Mola Mola, shaper artisan en Finistère", label: 'Résine' },
];

export default function Atelier() {
  return (
    <section id="atelier" className="py-32 lg:py-40 px-8 sm:px-12 lg:px-20 border-t border-sable-dark/30">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16"
        >
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-4">
            L'atelier
          </p>
          <h2 className="font-brand font-bold text-4xl sm:text-5xl lg:text-6xl text-anthracite leading-[1.15]">
            Le geste<br />
            <em className="not-italic text-anthracite/50">artisanal</em>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_320px] gap-12 lg:gap-20 items-start">

          {/* Grille 2×2 photos */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 gap-5"
          >
            {etapes.map((e, i) => (
              <div key={i} className="group">
                <div className="aspect-[4/3] overflow-hidden bg-sable-mid mb-2.5">
                  <img
                    src={e.src}
                    alt={e.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-[11px] text-anthracite-mid/60 tracking-[0.15em] uppercase">
                  {e.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Texte + specs */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="lg:pt-2"
          >
            <p className="text-[15px] text-anthracite-mid leading-relaxed mb-10">
              Chaque planche prend forme dans l'atelier de Plomeur, en Finistère.
              De l'ébauche au verre, chaque shape est façonné à la main en
              fonction du surfer, de son niveau et des vagues qu'il fréquente.
            </p>

            <dl className="space-y-6 mb-10">
              {[
                ['Matériaux',  'Mousse EPS / PU · Fibre de verre · Résine époxy ou polyester'],
                ['Finitions',  'Laquées, teintées, airbrush ou raw — selon vos souhaits'],
                ['Délais',     '4 à 8 semaines selon la commande'],
              ].map(([dt, dd]) => (
                <div key={dt}>
                  <dt className="text-[10px] font-semibold tracking-[0.2em] uppercase text-anthracite-mid/50 mb-1">
                    {dt}
                  </dt>
                  <dd className="text-[13px] text-anthracite leading-snug">{dd}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-turquoise hover:text-turquoise-dark transition-colors"
            >
              Discutons de votre projet →
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
