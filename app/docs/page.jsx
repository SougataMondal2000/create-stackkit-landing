import Copy from "../../components/Copy";
import Icon from "../../components/Icon";
import { stacks } from "../../lib/stacks";

export const metadata = { title: "Docs | create-stackkit" };

export default function Docs() {
  const links = [
    ["start", "Before you start"],
    ["flow", "Setup flow"],
    ...stacks.map((s) => [s.id, s.name]),
    ["full", "Full stack"],
    ["env", "Env and Git"],
    ["help", "Troubleshooting"],
  ];
  return (
    <div className="docs">
      <aside>
        {links.map(([id, title]) => (
          <a key={id} href={"#" + id}>
            {title}
          </a>
        ))}
      </aside>
      <article>
        <h1>Documentation</h1>
        <p>
          create-stackkit saves the repetitive first hour of a project: creating
          folders, wiring the database, writing env files and remembering what
          to ignore in Git.
        </p>

        <h2 id="start">Before you start</h2>
        <ul>
          <li>Node.js 20.19 or newer. The latest LTS is safest.</li>
          <li>pnpm, Yarn or Bun installed, if you plan to pick one.</li>
          <li>
            For backends, MongoDB running locally or a MongoDB Atlas connection
            string.
          </li>
          <li>
            An internet connection, because current versions are downloaded.
          </li>
        </ul>

        <h2 id="flow">Setup flow</h2>
        <Copy text="npm create @l1st3rrr/stackkit@latest my-app" />
        <ol>
          <li>
            Choose where the project folder should be created. Enter keeps the
            current folder.
          </li>
          <li>Choose frontend, backend or full stack.</li>
          <li>Choose a package manager.</li>
          <li>
            Choose the frontend and backend options. Vite or Next.js may ask
            questions of their own.
          </li>
          <li>
            Wait while files are generated and dependencies installed, then run
            the app.
          </li>
        </ol>
        <p>Skip the location question, or skip installing dependencies:</p>
        <Copy
          text={
            "npm create @l1st3rrr/stackkit@latest my-app -- --path ~/projects\nnpm create @l1st3rrr/stackkit@latest my-app -- --no-install"
          }
        />
        <p>
          Names use lowercase letters, numbers, hyphens and underscores. The
          target folder must be empty or new. The commands below use npm, so
          swap in your package manager.
        </p>

        {stacks.map((s) => (
          <section key={s.id} id={s.id} className="stack">
            <h2>
              <Icon icon={s.icon} size={24} /> {s.name}
            </h2>
            <p>{s.value}</p>
            <p>{s.choose}</p>
            <Copy text={s.setup} />
            <p>{s.after}</p>
            <h3>How data moves</h3>
            <ol className="chain">
              {s.flow.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ol>
            <h3>Folders and why you need them</h3>
            <table>
              <tbody>
                {s.folders.map(([name, why]) => (
                  <tr key={name}>
                    <td>
                      <code>{name}</code>
                    </td>
                    <td>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {s.note && <p>{s.note}</p>}
          </section>
        ))}

        <h2 id="full">Full stack</h2>
        <p>
          You get <code>client/</code> and <code>server/</code> side by side,
          each with its own dependencies, so they can be deployed separately.
          CORS is preset to your frontend’s address. Run each in its own
          terminal. The default database name is <code>server</code>.
        </p>

        <h2 id="env">Env and Git</h2>
        <table>
          <tbody>
            <tr>
              <td>
                <code>.env</code> / <code>.env.local</code>
              </td>
              <td>Your real values. Ignored by Git.</td>
            </tr>
            <tr>
              <td>
                <code>.env.example</code>
              </td>
              <td>Safe template to commit, so teammates know what to set.</td>
            </tr>
            <tr>
              <td>
                <code>.gitignore</code>
              </td>
              <td>
                Keeps secrets, dependencies and build output out of your
                repository.
              </td>
            </tr>
            <tr>
              <td>
                <code>.gitkeep</code>
              </td>
              <td>
                Lets Git track an empty folder. Delete it once the folder has
                files.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Values starting with <code>VITE_</code> or <code>NEXT_PUBLIC_</code>{" "}
          are visible in the browser. Never put secrets in them.
        </p>

        <h2 id="help">Troubleshooting</h2>
        <ul>
          <li>
            MongoDB will not connect: check it is running, or check your Atlas
            string and IP access list.
          </li>
          <li>
            CORS error: set <code>CLIENT_URL</code> to the exact frontend
            address and restart the server.
          </li>
          <li>
            Port in use: change <code>PORT</code> and update the frontend API
            URL to match.
          </li>
          <li>Folder not empty: pick a new name or location.</li>
        </ul>
      </article>
    </div>
  );
}
