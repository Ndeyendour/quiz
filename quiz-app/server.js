const express = require("express");
const mongoose = require("mongoose");
const { genererQuiz } = require("./quizGenerator");

const app = express();

const mongoURI = process.env.MONGODB_URL || "mongodb://localhost:27017/itcg"; // Fallback local

mongoose
  .connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Connexion réussie à MongoDB");
    // Démarrer le serveur après connexion à MongoDB
    app.listen(PORT, () =>
      console.log(`🚀 Serveur démarré sur le port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ Erreur de connexion MongoDB :", err.message);
    process.exit(1); // Arrête l'application si la connexion échoue
  });

// Endpoint pour générer un quiz
app.get("/api/quiz", async (req, res) => {
  const N = parseInt(req.query.nbQuestions) || 5;
  const repartition = { biologie: 0.3, chimie: 0.7 }; // exemple

  const quiz = await genererQuiz(N, repartition);
  await quiz.save(); // sauvegarde en base
  res.json(quiz);
});

app.listen(3000, () => console.log("API quiz en écoute sur http://localhost:3000"));
