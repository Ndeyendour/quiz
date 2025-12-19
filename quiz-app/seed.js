require("dotenv").config(); // Pour charger .env
const mongoose = require("mongoose");
const { Question } = require("./models");

async function ajouterQuestions() {
  try {
    // Connexion à MongoDB Atlas via .env
    await mongoose.connect(process.env.MONGODB_URL);

    await Question.create([
      { contenu: "Qu'est-ce que l'ADN ?", type: "texte", difficulte: "facile", tags: ["biologie"] },
      { contenu: "2 + 2 = ?", type: "QCM", difficulte: "facile", tags: ["math"] },
      { contenu: "L'eau bout à ?", type: "QCM", difficulte: "moyen", tags: ["chimie"] },
      { contenu: "Quel est le symbole de l'or ?", type: "QCM", difficulte: "moyen", tags: ["chimie"] },
      { contenu: "Cellule animale vs cellule végétale ?", type: "texte", difficulte: "moyen", tags: ["biologie"] }
    ]);

    console.log("Questions ajoutées !");
    process.exit();
  } catch (err) {
    console.error("Erreur lors de l'ajout des questions :", err.message);
    process.exit(1);
  }
}

ajouterQuestions();
