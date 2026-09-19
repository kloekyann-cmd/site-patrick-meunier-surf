'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import boardsData from '../../public/boards-gallery/boards-data.json';

const PAGE_SIZE = 6;

const sectionAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  viewport: { once: true, margin: '-80px' },
};

function Lightbox({ board, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-anthracite/85 backdrop-blur-sm" />

        {/* Panel */}
        <motion.div
          className="relative z-10 flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={`/boards-gallery/${board.file}`}
            alt={`${board.name} — planche de surf shapée par Mola Mola à Penmarc'h, Finistère`}
            className="max-h-[80vh] max-w-[90vw] object-contain rounded-sm shadow-2xl bg-white"
          />
          <p className="mt-4 font-display text-lg font-bold text-sable tracking-tight">
            {board.name}
          </p>
        </motion.div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center text-sable/70 hover:text-sable transition-colors duration-200"
          aria-label="Fermer"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="16" y2="16" />
            <line x1="16" y1="4" x2="4" y2="16" />
          </svg>
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Gallery() {
  const [count, setCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);
  const visible = boardsData.slice(0, count);
  const remaining = boardsData.length - count;

  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <section id="galerie" className="py-32 lg:py-40 px-8 sm:px-12 lg:px-20 bg-sable-mid">
      <div className="max-w-7xl mx-auto">

        <motion.div {...sectionAnim} className="mb-16">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-4">
            Créations
          </p>
          <h2 className="font-brand font-bold text-4xl sm:text-5xl text-anthracite leading-[1.15]">
            Galerie
          </h2>
        </motion.div>

        {boardsData.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="py-24 text-center"
          >
            <p className="font-sans text-sm text-anthracite-mid tracking-wide">
              Galerie en cours de mise à jour
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          >
            {visible.map((board, i) => (
              <div
                key={i}
                className="bg-white rounded-sm overflow-hidden shadow-sm cursor-zoom-in"
                onClick={() => setSelected(board)}
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={`/boards-gallery/${board.file}`}
                    alt={`${board.name} — planche de surf shapée par Mola Mola à Penmarc'h, Finistère`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.04]"
                  />
                </div>
                <div className="px-3 pb-3 pt-2 border-t border-sable-dark/20">
                  <p className="font-sans font-bold text-xs text-anthracite leading-snug">
                    {board.name}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {remaining > 0 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setCount(c => c + PAGE_SIZE)}
              className="px-8 py-3 border border-anthracite text-anthracite font-sans font-medium text-sm tracking-widest uppercase hover:bg-anthracite hover:text-sable transition-colors duration-300"
            >
              Voir plus — {remaining} planches restantes
            </button>
          </div>
        )}

      </div>

      {selected && <Lightbox board={selected} onClose={handleClose} />}
    </section>
  );
}
