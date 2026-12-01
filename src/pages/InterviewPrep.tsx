
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Lightbulb,
  MessageCircle,
  RotateCcw,
  Target,
  UserRound,
} from "lucide-react";

const questionCategories = [
  {
    name: "Personal",
    description: "Get comfortable talking about yourself.",
    questions: [
      "Tell me about yourself.",
      "What are your greatest strengths?",
      "What is one area you are working to improve?",
      "What motivates you?",
    ],
  },
  {
    name: "HR Questions",
    description: "Prepare for common HR interview questions.",
    questions: [
      "Why do you want to join our company?",
      "Where do you see yourself in five years?",
      "Why should we hire you?",
      "How do you handle feedback?",
    ],
  },
  {
    name: "Situational",
    description: "Practise explaining how you handle situations.",
    questions: [
      "Tell me about a challenge you faced and how you handled it.",
      "How would you handle a disagreement with a teammate?",
      "What would you do if you had multiple urgent tasks?",
      "How do you respond when something does not go as planned?",
    ],
  },
];

const answerTips = [
  "Start with a clear and direct response.",
  "Use a real example to support your answer.",
  "Keep your answer organised and focused.",
  "Finish confidently without rushing.",
];

export default function InterviewPrep() {
  const [activeCategory, setActiveCategory] = useState("Personal");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [intro, setIntro] = useState("");
  const [mockMode, setMockMode] = useState(false);
  const [mockIndex, setMockIndex] = useState(0);
  const [mockAnswer, setMockAnswer] = useState("");
  const [completed, setCompleted] = useState(false);

  const category =
    questionCategories.find((item) => item.name === activeCategory) ??
    questionCategories[0];

  const currentQuestion = category.questions[questionIndex];

  const mockQuestions = [
    "Tell me about yourself.",
    "What are your biggest strengths?",
    "Describe a challenge you successfully handled.",
    "Why are you interested in this opportunity?",
    "Do you have any questions for us?",
  ];

  const changeCategory = (name: string) => {
    setActiveCategory(name);
    setQuestionIndex(0);
    setAnswer("");
  };

  const nextQuestion = () => {
    setQuestionIndex((current) =>
      current < category.questions.length - 1 ? current + 1 : 0
    );
    setAnswer("");
  };

  const previousQuestion = () => {
    setQuestionIndex((current) =>
      current > 0 ? current - 1 : category.questions.length - 1
    );
    setAnswer("");
  };

  const startMockInterview = () => {
    setMockIndex(0);
    setMockAnswer("");
    setCompleted(false);
    setMockMode(true);
  };

  const nextMockQuestion = () => {
    if (mockIndex < mockQuestions.length - 1) {
      setMockIndex((current) => current + 1);
      setMockAnswer("");
    } else {
      setCompleted(true);
    }
  };

  const resetMockInterview = () => {
    setMockIndex(0);
    setMockAnswer("");
    setCompleted(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFDFC] text-[#264E70]">
      {/* Header */}
      <header className="border-b border-[#BBD4CE]/60 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="flex items-center gap-2 text-sm font-semibold text-[#264E70] transition hover:text-[#679186]"
          >
            <ArrowLeft size={18} />
            Back to SpeakBridge
          </a>

          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-[#FDEBD3] p-2">
              <BriefcaseBusiness size={20} />
            </div>
            <span className="text-lg font-bold">Interview Preparation</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        {/* Introduction */}
        <section className="mb-12 rounded-3xl bg-[#FDEBD3] px-7 py-10 md:px-12 md:py-14">
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold">
              <Target size={16} />
              Speak with confidence
            </span>

            <h1 className="mb-5 text-3xl font-bold leading-tight md:text-5xl">
              Prepare today.
              <br />
              Present your best self tomorrow.
            </h1>

            <p className="max-w-2xl text-base leading-7 text-[#264E70]/80 md:text-lg">
              Practise common interview questions, organise your thoughts,
              and develop the confidence to express yourself clearly in
              professional conversations.
            </p>

            <button
              onClick={startMockInterview}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#264E70] px-7 py-3.5 font-semibold text-white transition hover:bg-[#679186]"
            >
              Start Mock Interview
              <ArrowRight size={18} />
            </button>
          </div>
        </section>

        {/* Mock Interview */}
        {mockMode && (
          <section className="mb-12 rounded-3xl border border-[#BBD4CE] bg-white p-6 shadow-sm md:p-9">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-sm font-semibold text-[#679186]">
                  MOCK INTERVIEW
                </span>
                <h2 className="mt-1 text-2xl font-bold">
                  Your practice session
                </h2>
              </div>

              <button
                onClick={() => setMockMode(false)}
                className="rounded-full border border-[#BBD4CE] px-4 py-2 text-sm font-semibold hover:bg-[#FDEBD3]"
              >
                Close
              </button>
            </div>

            {!completed ? (
              <>
                <div className="mb-5 flex items-center justify-between text-sm text-[#679186]">
                  <span>Question {mockIndex + 1} of {mockQuestions.length}</span>
                  <span>{Math.round(((mockIndex + 1) / mockQuestions.length) * 100)}% completed</span>
                </div>

                <div className="mb-7 h-2 overflow-hidden rounded-full bg-[#BBD4CE]/40">
                  <div
                    className="h-full rounded-full bg-[#679186] transition-all"
                    style={{
                      width: `${((mockIndex + 1) / mockQuestions.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="rounded-2xl bg-[#FDEBD3]/60 p-6">
                  <p className="mb-3 text-sm font-semibold text-[#679186]">
                    INTERVIEW QUESTION
                  </p>
                  <h3 className="text-xl font-bold md:text-2xl">
                    {mockQuestions[mockIndex]}
                  </h3>
                </div>

                <label className="mt-7 mb-2 block font-semibold">
                  Your response
                </label>
                <textarea
                  value={mockAnswer}
                  onChange={(event) => setMockAnswer(event.target.value)}
                  placeholder="Take a moment to organise your thoughts, then write your response here..."
                  className="min-h-36 w-full rounded-2xl border border-[#BBD4CE] bg-[#FFFDFC] p-4 outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
                />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={resetMockInterview}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#679186] hover:bg-[#FDEBD3]"
                  >
                    <RotateCcw size={16} />
                    Restart
                  </button>

                  <button
                    onClick={nextMockQuestion}
                    className="inline-flex items-center gap-2 rounded-full bg-[#264E70] px-6 py-3 font-semibold text-white hover:bg-[#679186]"
                  >
                    {mockIndex === mockQuestions.length - 1
                      ? "Finish Interview"
                      : "Next Question"}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto mb-4 text-[#679186]" size={52} />
                <h3 className="text-2xl font-bold">Practice session completed!</h3>
                <p className="mx-auto mt-3 max-w-xl text-[#264E70]/70">
                  Well done! Review your responses and practise speaking them
                  aloud to build confidence.
                </p>
                <button
                  onClick={resetMockInterview}
                  className="mt-6 rounded-full bg-[#264E70] px-6 py-3 font-semibold text-white hover:bg-[#679186]"
                >
                  Practise Again
                </button>
              </div>
            )}
          </section>
        )}

        {/* Question Practice */}
        <section className="mb-14">
          <div className="mb-7">
            <span className="text-sm font-bold uppercase tracking-wider text-[#679186]">
              Question practice
            </span>
            <h2 className="mt-2 text-3xl font-bold">
              Explore interview questions
            </h2>
            <p className="mt-2 text-[#264E70]/70">
              Choose a category and practise expressing your answers.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-[280px_1fr]">
            <div className="space-y-3">
              {questionCategories.map((item) => (
                <button
                  key={item.name}
                  onClick={() => changeCategory(item.name)}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    activeCategory === item.name
                      ? "border-[#679186] bg-[#BBD4CE]/40"
                      : "border-[#BBD4CE]/60 bg-white hover:bg-[#FDEBD3]/60"
                  }`}
                >
                  <p className="font-bold">{item.name}</p>
                  <p className="mt-1 text-sm text-[#264E70]/65">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-[#BBD4CE]/70 bg-white p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="rounded-full bg-[#FDEBD3] px-4 py-2 text-sm font-semibold">
                  {activeCategory}
                </span>
                <span className="text-sm text-[#679186]">
                  {questionIndex + 1} / {category.questions.length}
                </span>
              </div>

              <h3 className="mb-7 text-2xl font-bold leading-snug">
                {currentQuestion}
              </h3>

              <label className="mb-2 block font-semibold">
                Structure your answer
              </label>
              <textarea
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Write down your thoughts and organise your response..."
                className="min-h-40 w-full rounded-2xl border border-[#BBD4CE] bg-[#FFFDFC] p-4 outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
              />

              <div className="mt-5 flex flex-wrap justify-between gap-3">
                <button
                  onClick={previousQuestion}
                  className="rounded-full border border-[#BBD4CE] px-5 py-3 font-semibold hover:bg-[#FDEBD3]"
                >
                  Previous
                </button>
                <button
                  onClick={nextQuestion}
                  className="inline-flex items-center gap-2 rounded-full bg-[#264E70] px-6 py-3 font-semibold text-white hover:bg-[#679186]"
                >
                  Next Question
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Self Introduction */}
        <section className="mb-14 grid gap-8 rounded-3xl bg-[#BBD4CE]/35 p-7 md:grid-cols-2 md:p-10">
          <div>
            <div className="mb-4 inline-flex rounded-2xl bg-white p-3">
              <UserRound size={26} />
            </div>
            <h2 className="text-3xl font-bold">
              Build your self-introduction
            </h2>
            <p className="mt-4 leading-7 text-[#264E70]/75">
              A confident introduction creates a strong first impression.
              Use this space to prepare the key points you want to share
              about yourself.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Your name and professional background",
                "Your skills and strengths",
                "Your experience or achievements",
                "Your career interests and goals",
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#679186]" size={18} />
                  <span className="text-sm">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <label className="mb-3 block font-semibold">
              Write your introduction
            </label>
            <textarea
              value={intro}
              onChange={(event) => setIntro(event.target.value)}
              placeholder="Hello, my name is... I have experience in... My strengths include..."
              className="min-h-56 w-full rounded-2xl border border-[#BBD4CE] bg-white p-4 outline-none transition focus:border-[#679186] focus:ring-2 focus:ring-[#BBD4CE]"
            />
            <p className="mt-2 text-right text-sm text-[#679186]">
              {intro.length} characters
            </p>
          </div>
        </section>

        {/* Tips */}
        <section className="mb-14">
          <div className="mb-7">
            <span className="text-sm font-bold uppercase tracking-wider text-[#679186]">
              Helpful guidance
            </span>
            <h2 className="mt-2 text-3xl font-bold">
              Tips for confident answers
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {answerTips.map((tip, index) => (
              <div
                key={tip}
                className="rounded-2xl border border-[#BBD4CE]/70 bg-white p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDEBD3] font-bold">
                  {index + 1}
                </div>
                <p className="font-semibold leading-6">{tip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="rounded-3xl bg-[#264E70] px-7 py-10 text-center text-white md:px-12">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <MessageCircle size={28} />
          </div>
          <h2 className="text-2xl font-bold md:text-3xl">
            Confidence comes with practice.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">
            Take your time, organise your thoughts, and let your personality
            come through in every answer.
          </p>
        </section>
      </main>
    </div>
  );
}
