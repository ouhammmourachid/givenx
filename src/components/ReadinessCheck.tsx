"use client";

import { useState } from "react";
import type { Dictionary } from "@/content";

/** Four questions, answered on the page and sent nowhere. */
export default function ReadinessCheck({ words }: { words: Dictionary["funding"]["check"] }) {
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => words.questions.map(() => null));
  const yes = answers.filter((answer) => answer === true).length;
  const result = answers.includes(null) ? words.wait : words.results[yes === 4 ? 2 : yes >= 2 ? 1 : 0];

  return (
    <div className="readiness">
      {words.questions.map((question, i) => (
        <fieldset key={question}>
          <legend>{question}</legend>
          <div className="yes-no">
            {[true, false].map((value) => (
              <label key={String(value)}>
                <input
                  type="radio"
                  name={`ready-${i}`}
                  checked={answers[i] === value}
                  onChange={() => setAnswers(answers.map((answer, j) => (j === i ? value : answer)))}
                />
                <span>{value ? words.yes : words.no}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <p className="readiness-result" role="status">
        {result}
      </p>
    </div>
  );
}
