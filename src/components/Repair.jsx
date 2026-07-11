const services = [
  {
    titre: "Dings & impacts",
    icone: "🌊",
    description:
      "Du petit ding de plage au cassage net, je répare proprement : ponçage, résinage et polish. La planche ressort comme neuve.",
    detail: "Résinage ponctuel, patch fibre, finition mate ou glossy",
    delai: "1 à 3 jours",
  },
  {
    titre: "Délaminage",
    icone: "☀️",
    description:
      "Bulles sous le pont, résine décollée après un été au soleil — j'assèche, découpe et recolle. La structure est préservée.",
    detail: "Diagnostic, ouverture, séchage, stratification et ponçage",
    delai: "3 à 7 jours",
  },
  {
    titre: "Ailerons & fin box",
    icone: "🔧",
    description:
      "Pose et repose de fin box (FCS, Futures, single fin), remplacement d'une dérive cassée, renforcement des bords.",
    detail: "Tous systèmes : FCS I & II, Futures, single fin, twin",
    delai: "1 à 2 jours",
  },
  {
    titre: "Leash plug",
    icone: "🔩",
    description:
      "Leash plug arraché ou fissuré, ce n'est pas anodin — je le remplace et renforce la zone autour pour tenir dans le temps.",
    detail: "Résinage et renfort fibre autour du plug",
    delai: "1 jour",
  },
  {
    titre: "Résinage complet",
    icone: "✨",
    description:
      "Ta vieille planche mérite une seconde vie ? Ponçage complet, re-résinage et polish pour retrouver une surface propre et imperméable.",
    detail: "Ponçage 80→400, résinage époxy ou poly, finition",
    delai: "5 à 10 jours",
  },
  {
    titre: "Cassage & réparation structurelle",
    icone: "🩹",
    description:
      "Planche pliée ou cassée en deux — oui, ça arrive. Je soude la mousse, stratifie et renforce pour lui rendre sa rigidité.",
    detail: "Évaluation préalable, réparation selon faisabilité",
    delai: "Sur devis",
  },
];

export default function Repair() {
  return (
    <section id="reparation" className="bg-vague py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <span className="text-bois text-xs font-semibold tracking-widest uppercase">
            Réparation
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl text-bois-fonce mt-2 mb-4 leading-tight">
            Toutes marques, toutes réparations
          </h2>
          <p className="text-terre text-lg max-w-xl mx-auto leading-relaxed">
            Avant de jeter une planche, amenez-la. Dans 9 cas sur 10, elle peut être sauvée
            et vous retrouvez une planche fonctionnelle pour bien moins cher qu'une neuve.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {services.map((s) => (
            <div
              key={s.titre}
              className="bg-cream rounded-2xl p-6 border border-sable-fonce/20 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl" role="img" aria-label={s.titre}>{s.icone}</span>
              <h3 className="font-heading text-xl text-bois-fonce mt-3 mb-2">{s.titre}</h3>
              <p className="text-terre text-sm leading-relaxed mb-4">{s.description}</p>
              <div className="border-t border-sable pt-3 flex flex-col gap-1">
                <p className="text-xs text-terre/70">{s.detail}</p>
                <p className="text-xs font-semibold text-ocean">Délai : {s.delai}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-bois rounded-2xl p-6 sm:p-8 text-cream text-center">
          <p className="font-heading text-xl mb-2">Un doute ? Amenez la planche.</p>
          <p className="text-cream/80 text-sm max-w-md mx-auto">
            Je donne toujours un avis gratuit en atelier. Pas de frais de diagnostic —
            on regarde ensemble ce qu'il est possible de faire et à quel prix.
          </p>
          <a
            href="#contact"
            className="inline-block mt-5 bg-cream text-bois-fonce px-6 py-3 rounded-full text-sm font-semibold hover:bg-sable transition-colors"
          >
            Me contacter pour un devis
          </a>
        </div>

      </div>
    </section>
  );
}
