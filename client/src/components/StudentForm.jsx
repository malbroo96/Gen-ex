import { useState } from "react";

export default function StudentForm() {
  const initialState = {
    studentName: "",
    schoolName: "",
    board: "",
    studentPhone: "",
    parentPhone: "",
    city: "",
    stream: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [currentStep, setCurrentStep] = useState("form"); // 'form', 'questionnaire', 'result'
  const [questionnaireData, setQuestionnaireData] = useState({});
  const [result, setResult] = useState("");

  const questions = [
    {
      id: "q1",
      question: "What subjects do you enjoy the most?",
      options: [
        { text: "Mathematics and Science", value: "science" },
        { text: "History and Literature", value: "arts" },
        { text: "Business and Economics", value: "commerce" },
        { text: "All equally", value: "notsure" },
      ],
    },
    {
      id: "q2",
      question: "What career interests you?",
      options: [
        { text: "Doctor, Engineer, Scientist", value: "science" },
        { text: "Writer, Teacher, Artist", value: "arts" },
        { text: "Entrepreneur, Accountant", value: "commerce" },
        { text: "Not sure yet", value: "notsure" },
      ],
    },
    {
      id: "q3",
      question: "How do you prefer to learn?",
      options: [
        { text: "Through experiments and problem-solving", value: "science" },
        { text: "Through reading and discussions", value: "arts" },
        {
          text: "Through practical applications and calculations",
          value: "commerce",
        },
        { text: "Depends on the topic", value: "notsure" },
      ],
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuestionnaireChange = (questionId, value) => {
    setQuestionnaireData((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // For now just log data (later API call)
    console.log("Student Data:", formData);

    // Move to questionnaire
    setCurrentStep("questionnaire");
  };

  const handleQuestionnaireSubmit = (e) => {
    e.preventDefault();

    // Calculate result based on answers
    const scores = { science: 0, arts: 0, commerce: 0, notsure: 0 };
    Object.values(questionnaireData).forEach((answer) => {
      if (scores[answer] !== undefined) {
        scores[answer]++;
      }
    });

    const maxScore = Math.max(...Object.values(scores));
    const recommended = Object.keys(scores).find(
      (key) => scores[key] === maxScore,
    );

    let recommendation = "";
    if (recommended === "science") {
      recommendation = "Science Stream";
    } else if (recommended === "arts") {
      recommendation = "Arts Stream";
    } else if (recommended === "commerce") {
      recommendation = "Commerce Stream";
    } else {
      recommendation = "Not Sure - Explore all options";
    }

    setResult(recommendation);
    setCurrentStep("result");
  };

  const resetForm = () => {
    setFormData(initialState);
    setQuestionnaireData({});
    setResult("");
    setCurrentStep("form");
  };

  if (currentStep === "questionnaire") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleQuestionnaireSubmit}
          className="bg-white w-full max-w-lg p-6 rounded-xl shadow-md space-y-4"
        >
          <h2 className="text-2xl font-bold text-center">
            Career Interest Questionnaire
          </h2>
          {questions.map((q) => (
            <div key={q.id}>
              <p className="font-medium mb-2">{q.question}</p>
              {q.options.map((option) => (
                <label key={option.value} className="block mb-1">
                  <input
                    type="radio"
                    name={q.id}
                    value={option.value}
                    onChange={(e) =>
                      handleQuestionnaireChange(q.id, e.target.value)
                    }
                    required
                    className="mr-2"
                  />
                  {option.text}
                </label>
              ))}
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Get Recommendation
          </button>
        </form>
      </div>
    );
  }

  if (currentStep === "result") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-md space-y-4 text-center">
          <h2 className="text-2xl font-bold">Recommended Stream</h2>
          <p className="text-lg">{result}</p>
          <button
            onClick={resetForm}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-lg p-6 rounded-xl shadow-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">
          Student Information Form
        </h2>

        <input
          type="text"
          name="studentName"
          value={formData.studentName}
          placeholder="Student Full Name"
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="schoolName"
          value={formData.schoolName}
          placeholder="School Name"
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        />

        <select
          name="board"
          value={formData.board}
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        >
          <option value="">Select Board</option>
          <option>CBSE</option>
          <option>ICSE</option>
          <option>State Board</option>
          <option>Other</option>
        </select>

        <input
          type="tel"
          name="studentPhone"
          value={formData.studentPhone}
          placeholder="Student Mobile Number"
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="parentPhone"
          value={formData.parentPhone}
          placeholder="Parent Mobile Number"
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="city"
          value={formData.city}
          placeholder="City / Area"
          className="w-full border p-2 rounded"
          onChange={handleChange}
          required
        />

        <select
          name="stream"
          value={formData.stream}
          className="w-full border p-2 rounded"
          onChange={handleChange}
        >
          <option value="">Preferred Stream (Optional)</option>
          <option>Science</option>
          <option>Commerce</option>
          <option>Arts</option>
          <option>Not Sure</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>

        <p className="text-xs text-gray-500 text-center">
          *Details will be used only for admission guidance purposes.
        </p>
      </form>
    </div>
  );
}
