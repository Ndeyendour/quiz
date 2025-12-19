require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { genererQuiz } = require("./quizGenerator");

const app = express();
const PORT = process.env.PORT || 3000;

// Connexion à MongoDB Atlas
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("✅ Connexion réussie à MongoDB");

    // Démarrer le serveur après connexion à MongoDB
    app.listen(PORT, () =>
      console.log(`🚀 Serveur démarré sur le port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ Erreur de connexion MongoDB :", err.message);
    process.exit(1);
  });

// Endpoint pour générer un quiz
app.get("/api/quiz", async (req, res) => {
  try {
    const N = parseInt(req.query.nbQuestions) || 5;
    const repartition = { biologie: 0.3, chimie: 0.7 }; // exemple

    const quiz = await genererQuiz(N, repartition);
    await quiz.save(); // sauvegarde en base
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
