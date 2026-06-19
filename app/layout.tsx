"use client";

import { useState, createContext } from "react";
import Link from "next/link";
import "./globals.css";

export const CategorieContext = createContext();

export default function RootLayout({ children }) {
  const categories = ["Tout", "Politique", "Économie", "Sport", "Culture", "Société", "International"];
  const [darkMode, setDarkMode] = useState(false);
  const [categorieActive, setCategorieActive] = useState("Tout");
  const [emailNewsletter, setEmailNewsletter] = useState("");
  const [messageNewsletter, setMessageNewsletter] = useState("");

  const inscriptionNewsletter = (e) => {
    e.preventDefault();
    if (!emailNewsletter.trim()) return;
    setMessageNewsletter("Merci ! Votre inscription à la newsletter est validée.");
    setEmailNewsletter("");
  };

  return (
    <html lang="fr" className={darkMode ? "dark" : ""}>
      <body className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased font-sans transition-colors duration-300 flex flex-col min-h-screen">
        
        <CategorieContext.Provider value={{ categorieActive, setCategorieActive }}>
          
          {/* BARRE DE NAVIGATION */}
          <nav className="bg-white border-b border-slate-200 dark:bg-slate-900 dark:border-slate-800 sticky top-0 z-50 shadow-sm transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
                <Link href="/" onClick={() => setCategorieActive("Tout")} className="text-2xl font-serif font-black tracking-wider text-slate-900 dark:text-white cursor-pointer hover:opacity-80">
                  📰 SENEPRESSE
                </Link>
                <div className="flex flex-wrap justify-center gap-3 text-sm font-semibold">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategorieActive(cat)}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        categorieActive === cat ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xl transition-all">
                    {darkMode ? "☀️" : "🌙"}
                  </button>
                  <Link href="/contributeur" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all shadow-sm">
                    + Écrire un article
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* CONTENU PRINCIPAL DE LA PAGE */}
          <div className="flex-grow">
            {children}
          </div>

          {/* PIED DE PAGE (FOOTER) ET NEWSLETTER */}
          <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-12 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4 py-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Colonne 1 : Présentation */}
                <div className="space-y-4">
                  <h3 className="text-lg font-serif font-black tracking-wider">📰 SENEPRESSE</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Plateforme de presse numérique moderne. Suivez l'actualité professionnelle et participez au débat en devenant citoyen contributeur.
                  </p>
                </div>

                {/* Colonne 2 : Liens rapides */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Navigation</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li><Link href="/" className="hover:text-blue-600">Accueil du journal</Link></li>
                    <li><Link href="/contributeur" className="hover:text-blue-600">Espace de rédaction</Link></li>
                    <li><span className="cursor-not-allowed opacity-50">Charte de modération</span></li>
                  </ul>
                </div>

                {/* Colonne 3 : Formulaire Newsletter */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Lettre d'information</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Recevez les breaking news directement par email.</p>
                  
                  {messageNewsletter ? (
                    <p className="text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400 p-2 rounded">{messageNewsletter}</p>
                  ) : (
                    <form onSubmit={inscriptionNewsletter} className="flex gap-2">
                      <input
                        type="email"
                        required
                        placeholder="Votre adresse email..."
                        value={emailNewsletter}
                        onChange={(e) => setEmailNewsletter(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-transparent text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button type="submit" className="px-4 py-2 bg-slate-950 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold rounded-lg hover:opacity-90">
                        S'abonner
                      </button>
                    </form>
                  )}
                </div>

              </div>

              {/* Copyright */}
              <div className="border-t border-slate-100 dark:border-slate-800 mt-8 pt-6 text-center text-xs text-slate-400">
                <p>© 2026 SENEPRESSE. Document confidentiel — Conforme V1.0 du Cahier des Charges.</p>
              </div>
            </div>
          </footer>

        </CategorieContext.Provider>
      </body>
    </html>
  );
}
