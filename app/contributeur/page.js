"use client";

import { useState } from "react";

export default function PageContributeur() {
  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("Société");
  const [contenu, setContenu] = useState("");
  const [statut, setStatut] = useState("");

  const categories = ["Politique", "Économie", "Sport", "Culture", "Société", "International"];

  const soumettreArticle = async (e) => {
    e.preventDefault();
    setStatut("Envoi en cours vers le serveur...");

    try {
      // Envoi de la requête vers notre API Back-end
      const response = await fetch("/api/articles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          titre: titre,
          categorie: categorie,
          contenu: contenu,
          tags: "",
        }),
      });

      const resultat = await response.json();

      if (response.ok) {
        setStatut(`Succès ! ${resultat.message}`);
        setTitre("");
        setContenu("");
      } else {
        setStatut(`Erreur : ${resultat.error}`);
      }
    } catch (error) {
      setStatut("Impossible de joindre le serveur. Vérifiez votre connexion.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-12 transition-colors duration-300">
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors duration-300">
        
        <h1 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-2">
          Espace Contributeur
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Soumettez vos écrits. Après validation par un éditeur, votre article sera publié.
        </p>

        {statut && (
          <div className="p-4 mb-6 text-sm font-medium rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            {statut}
          </div>
        )}

        <form onSubmit={soumettreArticle} className="space-y-6">
          {/* Champ Titre */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Titre de l'article *
            </label>
            <input
              type="text"
              required
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder="Entrez un titre percutant..."
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-transparent text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Champ Catégorie */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Catégorie principale *
            </label>
            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Champ Contenu */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Contenu de l'article *
            </label>
            <textarea
              required
              rows={8}
              value={contenu}
              onChange={(e) => setContenu(e.target.value)}
              placeholder="Rédigez le corps de votre article ici..."
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-transparent text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:outline-none font-serif text-base"
            ></textarea>
          </div>

          {/* Bouton de validation */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-all text-sm"
            >
              Envoyer pour validation
            </button>
          </div>
        </form>

      </div>
    </main>
  );
}
