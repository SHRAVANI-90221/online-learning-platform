
"use client";

import { use, useState } from "react";
import Link from "next/link";

const quizData: Record<string, any> = {
  "1": {
    title: "Web Development Masterclass",
    questions: [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyper Tool Multi Language",
          "Home Text Markup Language",
        ],
        answer: 0,
      },
      {
        question: "Which language is used for styling web pages?",
        options: ["Python", "CSS", "Java", "C++"],
        answer: 1,
      },
      {
        question: "Which tag is used for a hyperlink?",
        options: ["<p>", "<h1>", "<a>", "<img>"],
        answer: 2,
      },
      {
        question: "Which language makes web pages interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2,
      },
      {
        question: "Which property changes text color in CSS?",
        options: ["font-size", "color", "background", "margin"],
        answer: 1,
      },
    ],
  },

  "2": {
    title: "Python Programming",
    questions: [
      {
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "define", "def", "fun"],
        answer: 2,
      },
      {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/*", "--"],
        answer: 1,
      },
      {
        question: "Which data type stores True or False?",
        options: ["String", "Integer", "Boolean", "List"],
        answer: 2,
      },
      {
        question: "Which function displays output in Python?",
        options: ["input()", "print()", "show()", "display()"],
        answer: 1,
      },
      {
        question: "Which brackets are used to create a Python list?",
        options: ["()", "{}", "[]", "<>"],
        answer: 2,
      },
    ],
  },

  "3": {
    title: "UI/UX Design",
    questions: [
      {
        question: "What does UI stand for?",
        options: [
          "User Interface",
          "Unique Internet",
          "Universal Interaction",
          "User Information",
        ],
        answer: 0,
      },
      {
        question: "What does UX stand for?",
        options: [
          "User Extension",
          "User Experience",
          "Universal Experience",
          "Unique Exchange",
        ],
        answer: 1,
      },
      {
        question: "Which tool is commonly used for UI design?",
        options: ["Figma", "MySQL", "Python", "Excel"],
        answer: 0,
      },
      {
        question: "What is a wireframe?",
        options: [
          "A final website",
          "A basic layout structure",
          "A programming language",
          "A database",
        ],
        answer: 1,
      },
      {
        question: "What is the main goal of UX design?",
        options: [
          "Writing code",
          "Managing databases",
          "Improving user experience",
          "Creating servers",
        ],
        answer: 2,
      },
    ],
  },
};

export default function QuizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const quiz = quizData[id] || quizData["1"];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const questions = quiz.questions;

  const score = selectedAnswers.reduce((total, answer, index) => {
    return total + (answer === questions[index].answer ? 1 : 0);
  }, 0);

  const handleAnswer = (index: number) => {
    if (submitted) return;

    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[currentQuestion] = index;
    setSelectedAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setSubmitted(true);

      const previousBest = Number(
        localStorage.getItem(`learnhub_quiz_best_${id}`) || 0
      );

      if (score > previousBest) {
        localStorage.setItem(`learnhub_quiz_best_${id}`, String(score));
      }
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[#070817] text-white px-5 py-10">
      <div className="max-w-3xl mx-auto">

        <Link
          href={`/course/${id}`}
          className="text-purple-400 hover:text-purple-300"
        >
          ← Back to Course
        </Link>

        <div className="mt-8 mb-8">
          <p className="text-purple-400 text-sm font-semibold tracking-widest">
            LEARNHUB ASSESSMENT
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">
            Course Quiz
          </h1>

          <p className="text-gray-400 mt-2">{quiz.title}</p>
        </div>

        {!submitted ? (
          <div className="bg-gradient-to-br from-[#17162e] to-[#10172d] border border-purple-500/20 rounded-2xl p-6 md:p-8">

            <div className="flex justify-between text-sm text-gray-400 mb-4">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>5 Marks</span>
            </div>

            <div className="w-full bg-gray-700 h-2 rounded-full mb-8">
              <div
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="text-xl md:text-2xl font-semibold mb-7">
              {questions[currentQuestion].question}
            </h2>

            <div className="space-y-4">
              {questions[currentQuestion].options.map(
                (option: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      selectedAnswers[currentQuestion] === index
                        ? "border-purple-400 bg-purple-600/20 text-white"
                        : "border-gray-700 bg-[#0c1022] hover:border-purple-400"
                    }`}
                  >
                    <span className="mr-3 text-purple-400 font-bold">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {option}
                  </button>
                )
              )}
            </div>

            <div className="flex justify-between mt-9">
              <button
                onClick={() =>
                  setCurrentQuestion(Math.max(0, currentQuestion - 1))
                }
                disabled={currentQuestion === 0}
                className="px-5 py-3 rounded-lg bg-gray-700 disabled:opacity-40"
              >
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQuestion] === undefined}
                className="px-7 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 font-semibold disabled:opacity-40"
              >
                {currentQuestion === questions.length - 1
                  ? "Submit Quiz"
                  : "Next Question"}
              </button>
            </div>

          </div>
        ) : (
          <div className="bg-gradient-to-br from-[#17162e] to-[#10172d] border border-purple-500/20 rounded-2xl p-8 text-center">

            <div className="text-6xl mb-5">
              {score >= 3 ? "🏆" : "📚"}
            </div>

            <h2 className="text-3xl font-bold mb-3">
              {score >= 3 ? "Congratulations!" : "Keep Practicing!"}
            </h2>

            <p className="text-gray-400 mb-7">
              {score >= 3
                ? "You have successfully passed the quiz."
                : "You did not pass this time. Try again!"}
            </p>

            <div className="text-5xl font-bold text-purple-400 mb-3">
              {score}/5
            </div>

            <p className="text-gray-400 mb-7">
              Your Score: {score * 20}%
            </p>

            <div
              className={`inline-block px-8 py-3 rounded-full font-bold mb-8 ${
                score >= 3
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {score >= 3 ? "PASS" : "FAIL"}
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={restartQuiz}
                className="px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-semibold"
              >
                Retake Quiz
              </button>

              <Link
                href="/dashboard"
                className="px-7 py-3 rounded-xl border border-purple-500 text-purple-300"
              >
                Go to Dashboard
              </Link>
            </div>

          </div>
        )}

        <p className="text-center text-gray-500 text-sm mt-8">
          LearnHub • Test Your Knowledge
        </p>

      </div>
    </main>
  );
}