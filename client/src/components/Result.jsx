export default function Result({ questions, answers }) {
  let score = 0;

  questions.forEach((q, index) => {
    if (answers[index] === q.correctAnswer) {
      score++;
    }
  });

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md text-center space-y-4">
        <h2 className="text-2xl font-bold">Assessment Completed</h2>

        <p className="text-lg">
          You answered <span className="font-semibold">{score}</span> out of{" "}
          <span className="font-semibold">{questions.length}</span> questions
          correctly.
        </p>

        <p className="text-xl font-bold text-blue-600">Score: {percentage}%</p>

        <p className="text-gray-600 text-sm">
          This result is based on your responses and is intended for career
          guidance purposes only.
        </p>
      </div>
    </div>
  );
}
