const { Question, Quiz } = require("./models");

/**
 * Génère un quiz de N questions
 * @param {number} N - nombre total de questions
 * @param {Object} repartitionTags - exemple : { biologie: 0.3, chimie: 0.7 }
 */
async function genererQuiz(N, repartitionTags = null) {
  let questions = [];

  if (!repartitionTags) {
    questions = await Question.aggregate([{ $sample: { size: N } }]);
  } else {
    for (const [tag, proportion] of Object.entries(repartitionTags)) {
      const nbQuestions = Math.round(N * proportion);
      const q = await Question.aggregate([
        { $match: { tags: tag } },
        { $sample: { size: nbQuestions } }
      ]);
      questions = questions.concat(q);
    }

    if (questions.length < N) {
      const restant = N - questions.length;
      const autres = await Question.aggregate([{ $sample: { size: restant } }]);
      questions = questions.concat(autres);
    }
  }

  return new Quiz({ questions });
}

module.exports = { genererQuiz };
