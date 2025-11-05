"use client";

import Image from "next/image";
import { useState } from "react";

type Question = {
  id: string;
  prompt: string;
  options: string[];
};

const questions: Question[] = [
  {
    id: "style-goal",
    prompt: "Which style refresh are you most excited for this fall/winter?",
    options: [
      "Everyday cozy essentials",
      "Elevated campus layers",
      "Weekend adventure pieces",
      "Holiday-ready statement looks"
    ]
  },
  {
    id: "palette",
    prompt: "Pick the color tone that feels most like your winter wardrobe",
    options: [
      "Soft neutrals + creams",
      "Rich earth browns",
      "Deep navy + charcoal",
      "Bold icy brights"
    ]
  },
  {
    id: "fit",
    prompt: "How do you want your perfect cold-weather outfit to fit?",
    options: [
      "Relaxed and slouchy",
      "Classic and tailored",
      "Athletic and streamlined",
      "Mix of relaxed tops + fitted bottoms"
    ]
  },
  {
    id: "experience",
    prompt: "Where will you stress-test your new Hollister layers first?",
    options: [
      "Campus mornings & lecture halls",
      "Holiday travel days",
      "Snowy weekend getaways",
      "Cozy nights in with friends"
    ]
  }
];

export default function Page() {
  const total = questions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const activeQuestion = questions[currentIndex];
  const summaryEntries = questions
    .map((question) => ({
      question,
      answer: responses[question.id]
    }))
    .filter((entry) => Boolean(entry.answer));

  const handleSelect = (option: string) => {
    const nextResponses = {
      ...responses,
      [activeQuestion.id]: option
    };
    setResponses(nextResponses);

    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const restart = () => {
    setResponses({});
    setCurrentIndex(0);
    setCompleted(false);
  };

  return (
    <main className="page">
      <div className="banner">🌨 2025 Fall/Winter Feedback Program – Limited Time 🌨</div>

      <div className="card">
        <div className="logo-wrap" aria-hidden>
          <Image
            src="/hollister-logo.svg"
            alt="Hollister"
            width={160}
            height={60}
            priority
          />
        </div>

        <div className="progress" role="group" aria-label="Progress">
          <div className="progress-track">
            <div
              className="progress-bar"
              style={{ width: `${completed ? 100 : Math.max(10, ((currentIndex) / total) * 100)}%` }}
            />
          </div>
          <span className="progress-meta">
            {completed
              ? "Feedback captured"
              : `Question ${currentIndex + 1} of ${total}`}
          </span>
        </div>

        <div className="badge" role="status">
          <span className="badge-icon" aria-hidden>
            🕑
          </span>
          Takes 1–2 minutes
        </div>

        <section className="content">
          {completed ? (
            <div className="complete">
              <h1 className="title">Thanks for shaping the season.</h1>
              <p className="copy">
                You’re officially on the list for Hollister’s $500 Fall/Winter Program updates.
                Watch your inbox for early product drops, exclusive styling tips, and your chance
                to claim brand-new layers before anyone else.
              </p>
              <ul className="summary" aria-label="Your selections">
                {summaryEntries.map(({ question, answer }) => (
                  <li key={question.id}>
                    <span className="summary-question">{question.prompt}</span>
                    <span className="summary-answer">{answer}</span>
                  </li>
                ))}
              </ul>
              <button className="cta" type="button" onClick={restart}>
                Restart feedback
              </button>
            </div>
          ) : (
            <>
              <h1 className="title">{activeQuestion.prompt}</h1>
              <div className="options">
                {activeQuestion.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="option"
                    onClick={() => handleSelect(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      </div>

      <footer className="footer">
        <div className="footer-links">
          <a href="#privacy">Privacy</a>
          <span aria-hidden>•</span>
          <a href="#terms">Terms</a>
          <span aria-hidden>•</span>
          <a href="#support">Contact</a>
        </div>
        <div className="footer-meta">© {new Date().getFullYear()} Hollister Co. All rights reserved.</div>
        <div className="footer-meta domain">hollister-feedback.com</div>
      </footer>
    </main>
  );
}
