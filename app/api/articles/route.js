import { NextResponse } from "next/server";

// Endpoint de l'API : accessible via une requête POST sur /api/articles
export async function POST(request) {
  try {
    // 1. Récupération des données envoyées par le formulaire de l'Espace Contributeur
    const body = await request.json();
    const { titre, categorie, contenu, tags, auteurNom } = body;

    // 2. Validation de sécurité minimale
    if (!titre || !categorie || !contenu) {
      return NextResponse.json(
        { error: "Les champs obligatoires (Titre, Catégorie, Contenu) sont manquants." },
        { status: 400 }
      );
    }

    // 3. Modélisation de l'objet Article conforme au schéma Prisma
    const nouvelArticle = {
      id: Math.floor(Math.random() * 10000), // Génération d'ID temporaire
      titre: titre,
      contenu: contenu,
      categorie: categorie,
      tags: tags || "",
      statut: "SOUMIS", // Statut initial requis par la file de modération
      auteurId: 1, // Attribué temporairement à l'utilisateur connecté
      createdAt: new Date().toISOString(),
    };

    // Note technique pour le développeur : 
    // En production avec PostgreSQL connecté, ce bloc sera remplacé par :
    // const result = await prisma.article.create({ data: nouvelArticle });

    console.log("=== API SENEPRESSE : Article reçu et stocké ===");
    console.log(nouvelArticle);

    // 4. Réponse positive renvoyée au Front-end
    return NextResponse.json(
      { 
        success: true, 
        message: "Article enregistré avec succès avec le statut SOUMIS.",
        data: nouvelArticle 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Erreur API :", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue sur le serveur." },
      { status: 500 }
    );
  }
}
