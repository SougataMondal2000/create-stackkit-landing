import Link from 'next/link';
import { siGithub, siNpm } from 'simple-icons';
import Icon from '../components/Icon';
import { GITHUB_URL, NPM_URL } from '../lib/links';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';

export const metadata = {
  title: 'create-stackkit by L1st3RRR',
  description: 'Scaffold structured frontend, backend and full-stack projects with one command.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="brand">create-stackkit</Link>
          <nav>
            <Link href="/docs">Docs</Link>
            <a href={GITHUB_URL} aria-label="GitHub"><Icon icon={siGithub} /></a>
            <a href={NPM_URL} aria-label="npm"><Icon icon={siNpm} size={24} /></a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>Built by <a href={GITHUB_URL}>L1st3RRR</a>. Released under the MIT license.</footer>
      </body>
    </html>
  );
}
