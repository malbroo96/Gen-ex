export default function QuestionCard({
  questionData,
  selectedAnswer,
  onSelect,
  current,
  total,
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
      <p className="text-sm text-gray-500">
        Question {current} of {total}
      </p>

      <h3 className="text-lg font-semibold">
        {questionData.question}
      </h3>

      <div className="space-y-2">
        {questionData.options.map((option) => (
          <label
            key={option}
            className={`block border p-2 rounded cursor-pointer ${
              selectedAnswer === option
                ? "bg-blue-100 border-blue-500"
                : ""
            }`}
          >
            <input
              type="radio"
              name="answer"
              value={option}
              checked={selectedAnswer === option}
              onChange={() => onSelect(option)}
              className="mr-2"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}
