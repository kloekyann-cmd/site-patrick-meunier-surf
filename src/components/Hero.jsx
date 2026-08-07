'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const stats = [
  { val: '—', label: 'planches shapées' },
  { val: '—', label: "ans d'atelier" },
  { val: '—', label: 'depuis' },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0px', '150px']);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      // will-change: transform forces this element onto its own GPU compositing
      // layer, which ensures overflow:hidden correctly clips the parallax child
      // even when that child also creates a compositing layer (Chrome bug fix).
      style={{ willChange: 'transform' }}
    >
      {/* Background — extended height prevents white edges during parallax */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-30%',
          left: 0,
          right: 0,
          height: '160%',
          backgroundImage: "url('/hero/hero-wave-patrick.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          y: bgY,
        }}
      />

      {/* Gradient — heavy at bottom for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-anthracite/90 via-anthracite/35 to-anthracite/10"
      />

      {/* Spacer — fills top of hero so content sits at the bottom naturally.
          min-h-40 ensures at least 160 px of background is visible above content
          even when the viewport is short. flex-1 fills the rest on tall screens. */}
      <div className="flex-1 min-h-40" aria-hidden="true" />

      {/* Content anchored at bottom */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 sm:px-12 lg:px-20 pb-16 lg:pb-24">

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xs font-medium tracking-[0.25em] uppercase text-anthracite mb-6"
          style={{ textShadow: '0 1px 8px rgba(255,255,255,0.4)' }}
        >
          Penmarc'h · Plomeur
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-brand font-bold text-[clamp(4rem,10vw,8rem)] text-sable leading-[1.15] tracking-tight mb-6"
          style={{
            textShadow: '0 4px 30px rgba(0,0,0,0.6), 0 2px 10px rgba(0,0,0,0.5)',
            WebkitTextStroke: '2px currentColor',
            paintOrder: 'stroke fill',
          }}
        >
          Mola<br />Mola
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="font-brand text-xl sm:text-2xl text-turquoise mb-6"
        >
          La Torche · Surf &amp; Réparation
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-[15px] text-sable/85 max-w-sm leading-relaxed mb-8"
        >
          Artisan-shaper · Réparations · Conception sur-mesure
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row flex-wrap gap-3"
        >
          <a
            href="#galerie"
            className="inline-flex items-center justify-center bg-sable text-anthracite px-7 py-3.5 text-xs font-semibold tracking-widest uppercase hover:bg-sable/85 transition-colors"
          >
            Voir les créations
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center border border-sable/35 text-sable px-7 py-3.5 text-xs font-semibold tracking-widest uppercase hover:border-sable/70 hover:bg-sable/5 transition-colors"
          >
            Réparations
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-sable/35 text-sable px-7 py-3.5 text-xs font-semibold tracking-widest uppercase hover:border-sable/70 hover:bg-sable/5 transition-colors"
          >
            Prendre contact
          </a>
        </motion.div>

        {/* Stats + social — masqué temporairement (données "—" non disponibles)
            Réactiver quand les vrais chiffres sont connus.
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 pt-8 border-t border-sable/15 flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex gap-8 sm:gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-bold text-sable">{s.val}</p>
                <p className="text-[11px] text-sable/45 tracking-wide mt-0.5 uppercase">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <p className="text-[10px] text-sable/40 tracking-[0.2em] uppercase">Suivez-nous</p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Instagram" className="text-sable/40 hover:text-sable transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="#" aria-label="Facebook" className="text-sable/40 hover:text-sable transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
        */}

      </div>
    </section>
  );
}
