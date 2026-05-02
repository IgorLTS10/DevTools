'use client';

import { useState, useMemo } from 'react';
import CopyButton from '@/components/CopyButton/CopyButton';

const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum', 'pellentesque', 'habitant',
  'morbi', 'tristique', 'senectus', 'netus', 'malesuada', 'fames', 'ac', 'turpis',
  'egestas', 'vestibulum', 'tortor', 'quam', 'feugiat', 'vitae', 'ultricies',
  'augue', 'cras', 'pulvinar', 'mattis', 'nunc', 'dignissim', 'sapien',
  'placerat', 'orci', 'porta', 'dapibus', 'posuere', 'maecenas', 'pharetra',
  'convallis', 'varius', 'natoque', 'penatibus', 'magnis', 'dis', 'parturient',
  'montes', 'nascetur', 'ridiculus', 'mus', 'mauris', 'blandit', 'cursus', 'risus',
];

function generateWords(count: number): string {
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    result.push(LOREM_WORDS[i % LOREM_WORDS.length]);
  }
  return result.join(' ');
}

function generateSentence(): string {
  const len = 8 + Math.floor(Math.random() * 12);
  const words: string[] = [];
  for (let i = 0; i < len; i++) {
    words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
  }
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  return words.join(' ') + '.';
}

function generateParagraph(): string {
  const sentenceCount = 4 + Math.floor(Math.random() * 4);
  const sentences: string[] = [];
  for (let i = 0; i < sentenceCount; i++) {
    sentences.push(generateSentence());
  }
  return sentences.join(' ');
}

export default function LoremIpsumPage() {
  const [mode, setMode] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);

  const generated = useMemo(() => {
    let text = '';
    switch (mode) {
      case 'paragraphs': {
        const paras: string[] = [];
        for (let i = 0; i < count; i++) paras.push(generateParagraph());
        text = paras.join('\n\n');
        break;
      }
      case 'sentences': {
        const sents: string[] = [];
        for (let i = 0; i < count; i++) sents.push(generateSentence());
        text = sents.join(' ');
        break;
      }
      case 'words':
        text = generateWords(count);
        break;
    }

    if (startWithLorem && text.length > 0) {
      text = 'Lorem ipsum dolor sit amet, ' + text.slice(text.indexOf(' ', 5) + 1);
    }
    return text;
  }, [mode, count, startWithLorem]);

  const wordCount = generated.split(/\s+/).filter(Boolean).length;
  const charCount = generated.length;

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">📄</span> Lorem Ipsum Generator</h1>
        <p>Generate configurable placeholder text</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool generates <strong>Lorem Ipsum placeholder text</strong> that you can use in your designs, mockups, and prototypes.</p>
          <ul>
            <li>Choose between <strong>paragraphs</strong>, <strong>sentences</strong>, or <strong>words</strong> generation mode.</li>
            <li>Adjust the <strong>quantity</strong> using the slider or number input.</li>
            <li>Optionally start with the classic <strong>&quot;Lorem ipsum dolor sit amet...&quot;</strong> opening.</li>
            <li>Word and character counts are displayed in real time.</li>
          </ul>
          <p>Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s.</p>
        </div>
      </details>

      <div className="tool-container">
        <div className="tool-panel">
          <span className="panel-label">Options</span>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="toggle-group">
              <button className={`toggle-option ${mode === 'paragraphs' ? 'active' : ''}`} onClick={() => setMode('paragraphs')}>Paragraphs</button>
              <button className={`toggle-option ${mode === 'sentences' ? 'active' : ''}`} onClick={() => setMode('sentences')}>Sentences</button>
              <button className={`toggle-option ${mode === 'words' ? 'active' : ''}`} onClick={() => setMode('words')}>Words</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Quantity:</label>
              <input type="range" min={1} max={mode === 'words' ? 500 : mode === 'sentences' ? 50 : 20} value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ accentColor: 'var(--accent-primary)' }} />
              <input type="number" className="input-field" style={{ width: '70px', textAlign: 'center' }} min={1} max={mode === 'words' ? 500 : mode === 'sentences' ? 50 : 20} value={count} onChange={(e) => setCount(Math.max(1, Number(e.target.value)))} />
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <input type="checkbox" checked={startWithLorem} onChange={(e) => setStartWithLorem(e.target.checked)} />
              Start with &quot;Lorem ipsum...&quot;
            </label>
          </div>
        </div>

        <div className="tool-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="panel-label">Output</span>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span className="status-badge status-info">{wordCount} words</span>
              <span className="status-badge status-info">{charCount} chars</span>
              <CopyButton text={generated} />
            </div>
          </div>
          <div style={{ padding: '1.25rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', lineHeight: '1.75', fontSize: '0.9rem', color: 'var(--text-primary)', maxHeight: '500px', overflow: 'auto', whiteSpace: 'pre-wrap', border: '1px solid var(--border-light)' }}>
            {generated}
          </div>
        </div>
      </div>
    </div>
  );
}
