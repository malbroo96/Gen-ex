export function calculateScore(questions, answers) {
  let totalScore = 0;

  const categoryScore = {
    logical: 0,
    numerical: 0,
    verbal: 0,
    pattern: 0,
    visual: 0,
  };

  questions.forEach((question, index) => {
    if (answers[index] === question.correctAnswer) {
      totalScore++;

      if (categoryScore[question.category] !== undefined) {
        categoryScore[question.category]++;
      }
    }
  });

  return {
    totalScore,
    categoryScore,
    totalQuestions: questions.length,
    percentage: Math.round(
      (totalScore / questions.length) * 100
    ),
  };
}
