import Link from "next/link";
import * as si from "simple-icons";
import Command from "../components/Command";
import Explorer from "../components/Explorer";
import Terminal from "../components/Terminal";
import Icon from "../components/Icon";
import { GITHUB_URL, NPM_URL } from "../lib/links";
import "./home.css";

const tools = [
  [si.siVite, "React, Vue, Svelte, vanilla", "vite"],
  [si.siNextdotjs, "Official setup plus folders", "next"],
  [si.siExpress, "Layered API, TS or JS", "express"],
  [si.siNestjs, "Modular and typed", "nest"],
  [si.siMongodb, "Connected through Mongoose", "env"],
  [si.siTypescript, "Strict config included", "express"],
  [si.siNodedotjs, "Runtime for any backend", "start"],
  [si.siBun, "Runtime or package manager", "start"],
];

const steps = [
  ["Run", "One command, no global install."],
  ["Choose", "Folder, project type, stack."],
  ["Generate", "Files, env and dependencies."],
  ["Build", "Open the folder and write features."],
];

export default function Home() {
  return (
    <div className="home">
      <section className="top">
        <div className="intro">
          <h1>Skip the setup. Start on the feature.</h1>
          <p>
            Generate a frontend, a backend or both, with a clear folder
            structure, env files and Git rules from the first commit.
          </p>
          <Command />
          <div className="actions">
            <Link href="/docs" className="primary">
              Read the docs
            </Link>
            <a href={GITHUB_URL} target="_blank">
              <Icon icon={si.siGithub} />
              GitHub
            </a>
            <a href={NPM_URL}>
              <Icon icon={si.siNpm} size={26} target="_blank" />
              Package
            </a>
          </div>
        </div>
        <Terminal />
      </section>

      <div className="slider">
        <div className="track">
          {[0, 1].map((copy) => (
            // The second copy makes the loop seamless
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {tools.map(([icon, text, id]) => (
                <li key={icon.title}>
                  <Link
                    href={"/docs#" + id}
                    tabIndex={copy === 1 ? -1 : undefined}
                  >
                    <Icon icon={icon} size={28} />
                    <b>{icon.title}</b>
                    <span>{text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="panes">
        <div className="pane">
          <h2>What lands on disk</h2>
          <Explorer />
        </div>

        <div className="pane">
          <h2>Wired up, not just empty folders</h2>
          <p>An Express project starts with sensible defaults.</p>
          <pre className="code">
            <code>
              <i>// src/app.ts</i>
              {"\n"}
              app.<em>use</em>(<em>helmet</em>());{"\n"}
              app.<em>use</em>(<em>cors</em>({"{"} origin: env.CLIENT_URL {"}"}
              ));{"\n"}
              app.<em>use</em>(express.<em>json</em>({"{"} limit: <s>'1mb'</s>{" "}
              {"}"}));{"\n"}
              app.<em>use</em>(<em>morgan</em>(<s>'dev'</s>));{"\n\n"}
              app.<em>use</em>(<s>'/api'</s>, routes);{"\n"}
              app.<em>use</em>(notFound);{"\n"}
              app.<em>use</em>(errorHandler);
            </code>
          </pre>
          <pre className="code">
            <code>
              <i># .env (secret generated for you)</i>
              {"\n"}
              PORT=<s>8000</s>
              {"\n"}
              MONGO_URI=<s>mongodb://127.0.0.1:27017/my-app</s>
              {"\n"}
              JWT_SECRET=<s>••••••••••••••••</s>
              {"\n"}
              CLIENT_URL=<s>http://localhost:5173</s>
            </code>
          </pre>
        </div>

        <div className="pane">
          <h2>From command to code</h2>
          <ol className="timeline">
            {steps.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
          <h2>Current when you run it</h2>
          <p>
            Official generators and packages are requested at their latest
            release, so new projects do not start out of date.
          </p>
        </div>
      </section>
    </div>
  );
}
