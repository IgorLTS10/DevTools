'use client';

import { useState } from 'react';
import CopyButton from '@/components/CopyButton/CopyButton';

const LANGUAGES = [
  { value: 'babel', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'json', label: 'JSON' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
];

export default function CodeFormatterPage() {
  const [code, setCode] = useState('');
  const [formatted, setFormatted] = useState('');
  const [language, setLanguage] = useState('babel');
  const [tabWidth, setTabWidth] = useState(2);
  const [useSemicolons, setUseSemicolons] = useState(true);
  const [singleQuote, setSingleQuote] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFormat = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError('');
    try {
      const prettier = await import('prettier/standalone');
      const plugins = [];

      if (language === 'babel' || language === 'typescript' || language === 'json') {
        const babelPlugin = await import('prettier/plugins/babel');
        const estreePlugin = await import('prettier/plugins/estree');
        plugins.push(babelPlugin.default, estreePlugin.default);
      }
      if (language === 'typescript') {
        const tsPlugin = await import('prettier/plugins/typescript');
        plugins.push(tsPlugin.default);
      }
      if (language === 'html') {
        const htmlPlugin = await import('prettier/plugins/html');
        plugins.push(htmlPlugin.default);
      }
      if (language === 'css') {
        const cssPlugin = await import('prettier/plugins/postcss');
        plugins.push(cssPlugin.default);
      }

      const result = await prettier.format(code, {
        parser: language === 'json' ? 'json' : language,
        plugins,
        tabWidth,
        semi: useSemicolons,
        singleQuote,
        printWidth: 80,
      });
      setFormatted(result);
    } catch (e) {
      setError(`Formatting error: ${(e as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">✨</span> Code Formatter</h1>
        <p>Automatically format your code with Prettier</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool uses <strong>Prettier</strong> — the industry-standard code formatter — running directly in your browser.</p>
          <ul>
            <li>Supports <strong>JavaScript, TypeScript, JSON, HTML, and CSS</strong>.</li>
            <li>Customize formatting options: <strong>tab width</strong>, <strong>semicolons</strong>, and <strong>quote style</strong>.</li>
            <li>Paste messy or minified code and get <strong>beautifully formatted output</strong> instantly.</li>
            <li>No data is sent to any server — everything runs <strong>100% client-side</strong>.</li>
          </ul>
          <p>Tip: Try pasting minified JSON or unformatted JavaScript to see the magic happen!</p>
        </div>
      </details>

      <div className="tool-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <select className="select-field" value={language} onChange={(e) => setLanguage(e.target.value)}>
            {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
          </select>
          <select className="select-field" value={tabWidth} onChange={(e) => setTabWidth(Number(e.target.value))}>
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={useSemicolons} onChange={(e) => setUseSemicolons(e.target.checked)} />
            Semicolons
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={singleQuote} onChange={(e) => setSingleQuote(e.target.checked)} />
            Single quotes
          </label>
        </div>

        {error && <div className="status-badge status-error" style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}>⚠️ {error}</div>}

        <div className="tool-panels">
          <div className="tool-panel">
            <span className="panel-label">Source Code</span>
            <textarea className="tool-textarea" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Paste your code here..." spellCheck={false} style={{ minHeight: '300px' }} />
          </div>
          <div className="tool-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="panel-label">Formatted Code</span>
              <CopyButton text={formatted} />
            </div>
            <textarea className="tool-textarea" value={formatted} readOnly placeholder="Formatted code will appear here..." spellCheck={false} style={{ minHeight: '300px' }} />
          </div>
        </div>

        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={handleFormat} disabled={!code.trim() || loading}>
            {loading ? '⏳ Formatting...' : '✨ Format'}
          </button>
          <button className="btn btn-secondary" onClick={() => { setCode(''); setFormatted(''); setError(''); }}>
            🗑️ Clear
          </button>
        </div>
      </div>
    </div>
  );
}
