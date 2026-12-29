"use client";
import { useState } from "react";
import Copy from "./Copy";

const commands = {
  npm: "npm create @l1st3rrr/stackkit@latest",
  pnpm: "pnpm create @l1st3rrr/stackkit@latest",
  yarn: "yarn create @l1st3rrr/stackkit",
  bun: "bunx @l1st3rrr/create-stackkit@latest",
};

export default function Command() {
  const [pm, setPm] = useState("npm");
  return (
    <div className="command">
      <div className="tabs" role="group" aria-label="Package manager">
        {Object.keys(commands).map((k) => (
          <button key={k} aria-pressed={k === pm} onClick={() => setPm(k)}>
            {k}
          </button>
        ))}
      </div>
      <Copy text={commands[pm]} />
    </div>
  );
}
