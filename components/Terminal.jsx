"use client";
import { useEffect, useState } from "react";

const COMMAND = "npm create @l1st3rrr/stackkit@latest my-app";
const ANSWERS = [
  ["Where should it be created?", "~/projects"],
  ["Project type", "Full stack"],
  ["Package manager", "npm"],
  ["Frontend tool", "Vite + React + TypeScript"],
  ["Backend framework", "Express + MongoDB"],
];
const END = COMMAND.length + ANSWERS.length + 1;

export default function Terminal() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(END);
      return;
    }

    let n = 0;
    let timer;

    const tick = () => {
      n = n >= END ? 0 : n + 1;
      setStep(n);

      let delay = 550;
      if (n === END)
        delay = 3000; // hold the finished screen
      else if (n === 0)
        delay = 400; // short pause before restarting
      else if (n < COMMAND.length) delay = 45; // typing speed

      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);

  const shown = Math.max(0, step - COMMAND.length);

  // Hidden elements still take up space, so the height never changes
  const reveal = (visible) => ({
    className: visible ? "line" : undefined,
    style: { visibility: visible ? "visible" : "hidden" },
  });

  return (
    <div className="terminal">
      <div className="bar" style={{ paddingBlock: 10 }}>
        <span>{">>terminal"}</span>
      </div>
      <div className="screen">
        <p>
          $ {COMMAND.slice(0, step)}
          {step < COMMAND.length && (
            <i className="caret" style={{ marginRight: -8 }} />
          )}
          <span style={{ visibility: "hidden" }}>{COMMAND.slice(step)}</span>
        </p>
        {ANSWERS.map(([q, a], i) => (
          <p key={q} {...reveal(i < shown)}>
            {q}
            <b>{a}</b>
          </p>
        ))}
        <p {...reveal(step >= END)}>
          <span style={{ color: "var(--text)" }}>
            Done! Your project is ready.
          </span>
        </p>
      </div>
    </div>
  );
}
