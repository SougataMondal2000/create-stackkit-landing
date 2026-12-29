'use client';
import { useState } from 'react';

export default function Copy({ text }) {
  const [label, setLabel] = useState('Copy');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied');
    } catch {
      setLabel('Select and copy');
    }
    setTimeout(() => setLabel('Copy'), 1800);
  }
  return (
    <div className="cmd">
      <pre><code>{text}</code></pre>
      <button onClick={copy} aria-live="polite">{label}</button>
    </div>
  );
}
