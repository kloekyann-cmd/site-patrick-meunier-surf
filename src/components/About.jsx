const chiffres = [
  { valeur: "1998", label: "Début du shaping" },
  { valeur: "300+", label: "Planches shapées" },
  { valeur: "25+", label: "Ans d'expérience" },
  { valeur: "12", label: "Types de shapes maîtrisés" },
];

export default function About() {
  return (
    <section id="apropos" className="bg-sable py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Photo */}
          <div className="rounded-2xl overflow-hidden shadow-lg order-2 md:order-1">
            {/* Remplacer par une photo portrait de Patrick */}
            <img
              src="https://placehold.co/600x700/3D2B1F/F0E8D8?text=Photo+de+Patrick"
              alt="Mola Mola, shaper"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bio */}
          <div className="order-1 md:order-2">
            <span className="text-bois text-xs font-semibold tracking-widest uppercase">
              À propos
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl text-bois-fonce mt-2 mb-6 leading-tight">
              Shaper depuis<br />toujours
            </h2>

            <div className="space-y-4 text-terre leading-relaxed">
              <p>
                J'ai commencé à shaper en 1998, après des années à réparer mes propres planches
                dans le garage de mes parents à Capbreton. J'ai appris auprès de Mick Davie,
                un shaper australien installé en Bretagne, qui m'a transmis les bases du métier
                à l'ancienne.
              </p>
              <p>
                Depuis, j'ai shapé plus de 300 planches — des shortboards nerveux pour les surfs
                compétitifs locaux, des longboards croisière pour ceux qui cherchent la glisse pure,
                et des shapes hybrides pour tous ceux qui ne rentrent dans aucune case.
              </p>
              <p>
                Mon atelier est à Plomeur. Je travaille seul, à mon rythme. Ça prend un peu
                plus de temps qu'une usine, mais tu sais qui a shapé ta planche — et comment.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="bg-bois/10 text-bois-fonce text-xs font-semibold px-3 py-1.5 rounded-full">
                Penmarc'h, Finistère
              </span>
              <span className="bg-bois/10 text-bois-fonce text-xs font-semibold px-3 py-1.5 rounded-full">
                Atelier sur RDV
              </span>
              <span className="bg-bois/10 text-bois-fonce text-xs font-semibold px-3 py-1.5 rounded-full">
                Formé par Mick Davie (AUS)
              </span>
            </div>
          </div>
        </div>

        {/* Chiffres clés */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {chiffres.map((c) => (
            <div
              key={c.label}
              className="bg-cream rounded-2xl p-6 text-center shadow-sm"
            >
              <p className="font-heading text-4xl text-ocean font-bold">{c.valeur}</p>
              <p className="text-terre text-sm mt-1">{c.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
