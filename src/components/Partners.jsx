'use client';

import { motion } from 'framer-motion';

const partners = [
  {
    id: 'swelladdiction',
    contact: 'Cédric',
    company: 'Swelladdiction La Torche',
    address: "6 C route de Penmarc'h, 29120 Plomeur",
    phone: '02 98 92 77 82',
    email: 'latorche@swelladdiction.com',
    logo: '/partners/logos/swelladdiction-logo.png',
    initials: null,
    description: null,
  },
  {
    id: '29hood',
    contact: 'Thomas & Alan',
    company: '29 Hood Surf Club',
    address: "433 rue du musée de la préhistoire, 29760 Penmarc'h",
    phone: '07 87 51 56 47',
    email: 'contact@29hood.com',
    logo: '/partners/logos/29hood-logo.png',
    initials: null,
    description: null,
  },
  {
    id: 'slash',
    contact: 'Marc & Thibaud',
    company: 'Slash Boards',
    address: '10 ZA Bellevue, Merlevenez',
    phone: '06 29 86 17 40',
    email: 'slash.boards@wanadoo.fr',
    logo: '/partners/logos/slashboards-logo.png',
    initials: null,
    description: null,
  },
  {
    id: 'plongee',
    contact: 'Sebastien',
    company: 'Plongée Pro Services',
    address: null,
    phone: '06 09 05 07 09',
    email: 'plongee.pro.services@gmail.com',
    logo: '/partners/logos/plongeepro-logo.png',
    initials: null,
    description: null,
  },
  {
    id: 'bzh',
    contact: 'David',
    company: 'BZH Kite',
    address: null,
    phone: '06 33 45 75 12',
    email: 'contact@bzhkite.com',
    logo: '/partners/logos/bzhkite-logo.png',
    initials: null,
    description: null,
  },
  {
    id: 'kreizh',
    contact: 'William',
    company: 'Kreizh Breizh Sauvetage',
    address: 'Menez Kergwenn, 29540 Spézet',
    phone: '06 95 84 02 44',
    email: 'Kbss.asso@gmail.com',
    logo: '/partners/logos/kreizhbreizh-logo.png',
    initials: null,
    description: null,
  },
  {
    id: 'snsm',
    contact: 'Sylvain',
    company: 'SNSM CFI Quimper-Cornouaille',
    address: null,
    phone: '06 74 31 68 33',
    email: 'directeur.cfi.quimper-cornouaille@snsm.org',
    logo: '/partners/logos/snsm-logo.png',
    initials: null,
    description: null,
  },
  {
    id: 'sicomin',
    contact: null,
    company: 'Sicomin Epoxy Systems',
    address: null,
    phone: null,
    email: null,
    logo: '/partners/logos/sicomin-logo.png',
    initials: null,
    description: 'Fournisseur de matériaux',
  },
];

const institutionnels = [
  { id: 'penmarch', src: '/partners/logos/penmarch-logo.png', alt: 'Commune de Penmarc\'h' },
  { id: 'plomeur',  src: '/partners/logos/plomeur-logo.png',  alt: 'Commune de Plomeur'   },
];

function LogoBox({ src, alt }) {
  return (
    <div className="w-12 h-12 flex items-center justify-center overflow-hidden">
      <img src={src} alt={alt} className="w-full h-full object-contain" />
    </div>
  );
}

function InitialsBadge({ initials }) {
  return (
    <div className="w-12 h-12 bg-sable border border-sable-dark/40 flex items-center justify-center">
      <span className="text-[10px] font-bold tracking-wider text-anthracite">{initials}</span>
    </div>
  );
}

function PartnerCard({ partner, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
      viewport={{ once: true, margin: '-80px' }}
      className="p-6 border border-sable-dark/30 bg-sable flex flex-col gap-4"
    >
      <div>
        {partner.logo ? (
          <LogoBox src={partner.logo} alt={`Logo ${partner.company}`} />
        ) : (
          <InitialsBadge initials={partner.initials} />
        )}
      </div>

      <div>
        <p className="font-semibold text-sm text-anthracite leading-snug">{partner.company}</p>
        {partner.contact && (
          <p className="text-[12px] text-anthracite-mid mt-0.5">{partner.contact}</p>
        )}
        {partner.description && (
          <p className="text-[12px] text-anthracite-mid/60 italic mt-1">{partner.description}</p>
        )}
      </div>

      {partner.address && (
        <p className="text-[12px] text-anthracite-mid/70 leading-snug">{partner.address}</p>
      )}

      {(partner.phone || partner.email) && (
        <div className="space-y-1 mt-auto">
          {partner.phone && (
            <a
              href={`tel:${partner.phone.replace(/\s/g, '')}`}
              className="block text-[12px] text-turquoise hover:text-turquoise-dark transition-colors"
            >
              {partner.phone}
            </a>
          )}
          {partner.email && (
            <a
              href={`mailto:${partner.email}`}
              className="block text-[12px] text-anthracite-mid/70 hover:text-anthracite transition-colors break-all"
            >
              {partner.email}
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function Partners() {
  return (
    <section id="partenaires" className="py-32 lg:py-40 px-8 sm:px-12 lg:px-20 border-t border-sable-dark/30">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16"
        >
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-turquoise mb-4">
            Réseau
          </p>
          <h2 className="font-brand font-bold text-4xl sm:text-5xl text-anthracite leading-[1.15]">
            Partenaires
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {partners.map((partner, i) => (
            <PartnerCard key={partner.id} partner={partner} index={i} />
          ))}
        </div>

        {/* Logos institutionnels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 pt-10 border-t border-sable-dark/20 flex items-center gap-8"
        >
          {institutionnels.map(({ id, src, alt }) => (
            <div key={id} className="w-10 h-10 flex items-center justify-center overflow-hidden opacity-60 hover:opacity-100 transition-opacity">
              <img src={src} alt={alt} className="w-full h-full object-contain" />
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
