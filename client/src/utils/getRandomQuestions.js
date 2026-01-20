export function getRandomQuestions(allQuestions, count = 30) {
  if (allQuestions.length <= count) {
    return allQuestions;
  }

  const shuffled = [...allQuestions].sort(
    () => 0.5 - Math.random()
  );

  return shuffled.slice(0, count);
}
