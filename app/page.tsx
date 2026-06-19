"use client";

import { useState, useContext } from "react";
import { CategorieContext } from "./layout";

export default function Home() {
  // Récupération de la catégorie cliquée depuis le menu global
  const { categorieActive } = useContext(CategorieContext);

  const articleALaUne = {
    id: 1,
    titre: "Économie numérique : Le hub technologique régional prend son envol",
    resume: "Grâce à de nouveaux investissements massifs dans les infrastructures de fibre optique et l'accompagnement des start-ups, la région s'impose comme le nouveau pôle attractif de l'Afrique de l'Ouest.",
    categorie: "Économie",
    date: "19 Juin 2026",
    auteur: "Awa Diop",
    tempsLecture: "4 min",
  };

  const articlesRecents = [
    { id: 2, titre: "Ligue Nationale : Les outsiders créent la surprise ce week-end", categorie: "Sport", date: "19 Juin 2026" },
    { id: 3, titre: "Ouverture du festival international des arts contemporains", categorie: "Culture", date: "18 Juin 2026" },
    { id: 4, titre: "Nouvelles réformes éducatives : Ce qui change à la rentrée", categorie: "Société", date: "18 Juin 2026" },
    { id: 5, titre: "Inflation mondiale : Les marchés régionaux résistent mieux que prévu", categorie: "Économie", date: "17 Juin 2026" },
    { id: 6, titre: "Tensions diplomatiques : Les frontières sous haute surveillance", categorie: "International", date: "16 Juin 2026" },
  ];

  const [commentaires, setCommentaires] = useState([
    { id: 1, auteur: "Mamadou Diallo", texte: "Une excellente opportunité pour notre jeunesse passionnée de tech !", date: "Il y a 2 heures" }
  ]);
  const [nouveauCommentaire, setNouveauCommentaire] = useState("");
  const [nomAuteur, setNomAuteur] = useState("");

  const soumettreCommentaire = (e) => {
    e.preventDefault();
    if (!nouveauCommentaire.trim() || !nomAuteur.trim()) return;
    setCommentaires([{ id: Date.now(), auteur: nomAuteur, texte: nouveauCommentaire, date: "À l'instant (En attente)" }, ...commentaires]);
    setNouveauCommentaire("");
    setNomAuteur("");
  };

  // Logique de filtrage dynamique
  const afficherLaUne = categorieActive === "Tout" || categorieActive === "Économie";
  const actualitesFiltrees = articlesRecents.filter(
    (art) => categorieActive === "Tout" || art.categorie === categorieActive
  );

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-12 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        {/* Titre dynamique de la section */}
        <h2 className="text-xl font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6">
          Flux d'actualités ➔ {categorieActive}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ZONE DE GAUCHE : Affichée seulement si compatible avec le filtre */}
          <div className="lg:col-span-2 space-y-8">
            {afficherLaUne ? (
              <>
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-colors duration-300">
                  <div>
                    <span className="inline-block bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                      {articleALaUne.categorie}
                    </span>
                    <h2 className="text-2xl md:text-4xl font-serif font-black text-slate-900 dark:text-white leading-tight mb-4">
                      {articleALaUne.titre}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg mb-6 leading-relaxed">
                      {articleALaUne.resume}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
                    <p>Par <span className="font-semibold text-slate-700 dark:text-slate-200">{articleALaUne.auteur}</span></p>
                    <span>{articleALaUne.date}</span>
                  </div>
                </div>

                {/* Espace Commentaires */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">💬 Réactions</h3>
                  <form onSubmit={soumettreCommentaire} className="mb-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input type="text" required placeholder="Pseudo..." value={nomAuteur} onChange={(e) => setNomAuteur(e.target.value)} className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-transparent text-slate-900 dark:text-white" />
                      <input type="text" required placeholder="Votre commentaire..." value={nouveauCommentaire} onChange={(e) => setNouveauCommentaire(e.target.value)} className="md:col-span-2 px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm bg-transparent text-slate-900 dark:text-white" />
                    </div>
                    <button type="submit" className="px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold rounded-lg shadow-sm">Publier</button>
                  </form>
                  <div className="space-y-4">
                    {commentaires.map((com) => (
                      <div key={com.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">{com.auteur} <span className="text-xs text-slate-400 font-normal ml-2">{com.date}</span></h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{com.texte}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800 text-slate-500">
                Aucun article majeur "À la une" pour la catégorie <span className="font-bold text-blue-600">{categorieActive}</span> aujourd'hui. Consultez le fil d'actualités ci-contre.
              </div>
            )}
          </div>

          {/* ZONE DE DROITE : Fil d'actualités filtré */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm h-fit transition-colors duration-300">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
              ⚡ Fil {categorieActive}
            </h3>
            
            {actualitesFiltrees.length > 0 ? (
              <div className="space-y-6">
                {actualitesFiltrees.map((article) => (
                  <div key={article.id} className="group border-b border-slate-100 dark:border-slate-800/60 pb-4 last:border-0 last:pb-0">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase block mb-1">{article.categorie}</span>
                    <h4 className="font-serif font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 transition-colors text-base leading-snug">{article.titre}</h4>
                    <span className="text-xs text-slate-400 block mt-2">{article.date}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400 text-center py-4">Aucune dépêche récente dans cette catégorie.</p>
            )}
          </div>

        </div>

      </div>
    </main>
  );
}
