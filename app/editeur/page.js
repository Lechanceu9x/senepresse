"use client";

import { useState } from "react";

export default function TableauDeBordEditeur() {
  // Données de simulation conformes à la file d'attente "SOUMIS"
  const [contributions, setContributions] = useState([
    { id: 101, auteur: "Koffi Mensah", titre: "Les défis du transport urbain régional", categorie: "Société", date: "Il y a 10 min" },
    { id: 102, auteur: "Fatou Ndiaye", titre: "Crypto-monnaies : Quelle régulation pour nos banques ?", categorie: "Économie", date: "Il y a 1 heure" }
  ]);

  const [historique, setHistorique] = useState([]);

  const gererDecision = (id, action) => {
    const articleConcerne = contributions.find((art) => art.id === id);
    if (!articleConcerne) return;

    // Simulation du changement de workflow requis en Phase 1
    const articleMisAJour = { 
      ...articleConcerne, 
      statut: action === "approuver" ? "APPROUVÉ" : "REJETÉ" 
    };

    setHistorique([articleMisAJour, ...historique]);
    setContributions(contributions.filter((art) => art.id !== id));
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* En-tête de l'administration */}
        <div>
          <h1 className="text-3xl font-serif font-black text-slate-900 dark:text-white">Espace Éditeur & Modération</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Gérez le flux de publication et validez les écrits des contributeurs.</p>
        </div>

        {/* Mini Blocs de Statistiques en temps réel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-400 uppercase">En attente</span>
            <p className="text-2xl font-bold text-orange-500">{contributions.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-400 uppercase">Traités</span>
            <p className="text-2xl font-bold text-green-500">{historique.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-400 uppercase">Rôle actif</span>
            <p className="text-sm font-bold text-blue-600 dark:text-blue-400">Éditeur en chef</p>
          </div>
        </div>

        {/* File de modération active */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📥 Articles en attente de relecture</h2>
          
          {contributions.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {contributions.map((art) => (
                <div key={art.id} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{art.categorie}</span>
                    <h3 className="font-serif font-bold text-slate-800 dark:text-slate-100 text-lg mt-0.5">{art.titre}</h3>
                    <p className="text-xs text-slate-400 mt-1">Soumis par <span className="font-semibold text-slate-600 dark:text-slate-300">{art.auteur}</span> • {art.date}</p>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button onClick={() => gererDecision(art.id, "approuver")} className="flex-1 md:flex-none px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg transition-all shadow-sm">Approuver</button>
                    <button onClick={() => gererDecision(art.id, "rejeter")} className="flex-1 md:flex-none px-4 py-1.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-bold rounded-lg transition-all">Refuser</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400 text-center py-6">Parfait ! La file de modération est vide.</p>
          )}
        </div>

        {/* Historique des décisions */}
        {historique.length > 0 && (
          <div className="bg-slate-100 dark:bg-slate-900/40 rounded-2xl p-6 border border-dashed border-slate-200 dark:border-slate-800">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Historique récent</h2>
            <div className="space-y-2">
              {historique.map((art) => (
                <div key={art.id} className="text-xs flex justify-between items-center bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                  <span className="truncate max-w-md text-slate-600 dark:text-slate-300"><strong>[{art.statut}]</strong> {art.titre}</span>
                  <span className="text-slate-400">{art.auteur}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
