"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const initialForm = { nom: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [statut, setStatut] = useState(null); // "envoi" | "ok"

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatut("envoi");
    // TODO : brancher sur Resend, Formspree ou Netlify Forms
    await new Promise((r) => setTimeout(r, 900));
    setStatut("ok");
    setForm(initialForm);
  }

  return (
    <section id="contact" className="py-20 lg:py-24 px-8 sm:px-12 lg:px-20" style={{ background: '#0a2540' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        viewport={{ once: true, margin: '-80px' }}
        className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start"
      >

        {/* Gauche : titre + photo + infos */}
        <div>
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-3">
            Contact
          </p>
          <h2 className="font-brand font-bold text-5xl sm:text-6xl text-sable leading-[1.15] mb-4">
            Nous contacter
          </h2>

          {/* Texte d'intro */}
          <p className="text-base text-sable/70 leading-relaxed mb-6 max-w-sm">
            Pour toute réparation, devis ou fabrication de votre nouvelle planche,
            n'hésitez pas à nous solliciter ! Sur rendez-vous !
          </p>

          {/* Photo portrait */}
          <div className="mb-6 w-full max-w-[180px]">
            <img
              src="/contact/patrick-portrait.jpg"
              alt="Patrick Meunier, artisan-shaper Mola Mola à Penmarc'h, Finistère"
              className="w-full aspect-[3/4] object-cover object-top"
            />
          </div>

          {/* Coordonnées */}
          <ul className="space-y-2 text-sm text-sable/60 mb-5">
            <li>
              <a
                href="https://maps.google.com/?q=47.834278,-4.293506"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sable transition-colors"
              >
                48 Trémillec, 29120 Plomeur
              </a>
            </li>
            <li>
              <a href="tel:+33678942206" className="hover:text-sable transition-colors">
                06 78 94 22 06
              </a>
            </li>
            <li>
              <a href="mailto:molasurf@free.fr" className="hover:text-sable transition-colors">
                molasurf@free.fr
              </a>
            </li>
          </ul>

          {/* Carte Google Maps */}
          <div className="mt-5 mb-5 overflow-hidden rounded">
            <iframe
              src="https://www.google.com/maps?q=47.834278,-4.293506&z=15&output=embed"
              width="100%"
              height="200"
              style={{ border: 0, display: "block" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation Mola Mola — 48 Trémillec, Plomeur"
            />
          </div>

          {/* Lien documentaire TEBEO */}
          <a
            href="https://vimeo.com/467260863"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-turquoise hover:text-turquoise-dark transition-colors font-medium"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 7a1 1 0 0 0-1-.06L13 9.42V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1.42l5.6 2.48A1 1 0 0 0 20 16V8a1 1 0 0 0-.41-.83z" opacity=".15"/>
              <polygon points="23 7 16 12 23 17 23 7"/>
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            Retrouvez-nous dans le documentaire TEBEO →
          </a>
        </div>

        {/* Droite : formulaire */}
        <div>
          {statut === "ok" ? (
            <div className="py-10 flex flex-col items-start gap-4">
              <p className="font-display text-3xl font-bold text-sable">Message envoyé.</p>
              <p className="text-sm text-sable/40">Nous vous répondrons dans les meilleurs délais.</p>
              <button
                onClick={() => setStatut(null)}
                className="mt-4 text-xs text-turquoise underline underline-offset-4 hover:text-turquoise-dark transition-colors"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="flex flex-col gap-2">
                <label htmlFor="nom" className="text-xs font-semibold tracking-[0.2em] uppercase text-sable/40">
                  Nom
                </label>
                <input
                  id="nom"
                  name="nom"
                  type="text"
                  required
                  value={form.nom}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className="bg-transparent border-b border-sable/15 py-2.5 text-base text-sable placeholder:text-sable/20 focus:outline-none focus:border-turquoise transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-semibold tracking-[0.2em] uppercase text-sable/40">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="votre@email.fr"
                  className="bg-transparent border-b border-sable/15 py-2.5 text-base text-sable placeholder:text-sable/20 focus:outline-none focus:border-turquoise transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold tracking-[0.2em] uppercase text-sable/40">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Votre message"
                  className="bg-transparent border-b border-sable/15 py-2.5 text-base text-sable placeholder:text-sable/20 focus:outline-none focus:border-turquoise transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={statut === "envoi"}
                className="bg-turquoise text-sable px-8 py-3.5 text-xs font-semibold tracking-widest uppercase hover:bg-turquoise-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {statut === "envoi" ? "Envoi…" : "Envoyer →"}
              </button>

            </form>
          )}
        </div>

      </motion.div>
    </section>
  );
}
