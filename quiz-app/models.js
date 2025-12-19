const mongoose = require("mongoose");

// Question : contenu, type, difficulté, tags
const questionSchema = new mongoose.Schema({
  contenu: String,
  type: { type: String, enum: ["QCM", "texte", "vrai_faux"], default: "QCM" },
  difficulte: { type: String, enum: ["facile", "moyen", "difficile"], default: "facile" },
  tags: [String]
});
const Question = mongoose.model("Question", questionSchema);

// Quiz : liste de questions + score
const quizSchema = new mongoose.Schema({
  questions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  score: { type: Number, default: 0 }
});
const Quiz = mongoose.model("Quiz", quizSchema);

module.exports = { Question, Quiz };
