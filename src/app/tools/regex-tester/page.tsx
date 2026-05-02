'use client';

import { useState, useMemo, useEffect } from 'react';
import CopyButton from '@/components/CopyButton/CopyButton';

interface MatchInfo {
  fullMatch: string;
  groups: string[];
  index: number;
}

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [testText, setTestText] = useState('');
  const [error, setError] = useState('');

  const toggleFlag = (f: string) => {
    setFlags(prev => prev.includes(f) ? prev.replace(f, '') : prev + f);
  };

  const { matches, highlightedText, regexError } = useMemo(() => {
    if (!pattern || !testText) return { matches: [] as MatchInfo[], highlightedText: '', regexError: '' };
    try {
      const regex = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
      const matchList: MatchInfo[] = [];
      let match;
      while ((match = regex.exec(testText)) !== null) {
        matchList.push({ fullMatch: match[0], groups: match.slice(1), index: match.index });
        if (!match[0]) break;
      }
      let result = '';
      let lastIndex = 0;
      const colors = ['rgba(124,58,237,0.2)', 'rgba(244,114,182,0.2)', 'rgba(52,211,153,0.2)'];
      matchList.forEach((m, i) => {
        result += escapeHtml(testText.slice(lastIndex, m.index));
        const c = colors[i % colors.length];
        result += `<mark style="background:${c};border-radius:3px;padding:1px 2px;border-bottom:2px solid ${c.replace('0.2', '0.8')}">${escapeHtml(m.fullMatch)}</mark>`;
        lastIndex = m.index + m.fullMatch.length;
      });
      result += escapeHtml(testText.slice(lastIndex));
      return { matches: matchList, highlightedText: result, regexError: '' };
    } catch (e) {
      return { matches: [] as MatchInfo[], highlightedText: '', regexError: `Invalid regex: ${(e as Error).message}` };
    }
  }, [pattern, flags, testText]);

  useEffect(() => {
    setError(regexError);
  }, [regexError]);

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">🎯</span> Regex Tester</h1>
        <p>Test your regular expressions in real time</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool lets you <strong>test regular expressions</strong> against any text and see matches highlighted in real time.</p>
          <ul>
            <li>Type your regex pattern and the test text — matches are <strong>highlighted instantly</strong>.</li>
            <li>Toggle <strong>flags</strong>: <code>g</code> (global), <code>i</code> (case-insensitive), <code>m</code> (multiline), <code>s</code> (dotAll).</li>
            <li>View <strong>capture groups</strong> for each match in the details panel below.</li>
            <li>Each match can be <strong>copied individually</strong> for quick use.</li>
          </ul>
          <p>Uses JavaScript&apos;s native <code>RegExp</code> engine — what you test here is exactly what runs in your code.</p>
        </div>
      </details>

      <div className="tool-container">
        <div className="tool-panel">
          <span className="panel-label">Pattern</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>/</span>
            <input type="text" className="input-field" style={{ flex: 1, fontFamily: 'var(--font-mono)', minWidth: '200px' }} value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="[a-zA-Z0-9]+" spellCheck={false} />
            <span style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>/{flags}</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            {['g', 'i', 'm', 's'].map((f) => (
              <button key={f} className={`toggle-option ${flags.includes(f) ? 'active' : ''}`} onClick={() => toggleFlag(f)}
                style={{ background: flags.includes(f) ? 'var(--accent-primary)' : 'var(--bg-input)', color: flags.includes(f) ? 'white' : 'var(--text-secondary)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.3rem 0.7rem', fontSize: '0.78rem' }}>
                {f}
              </button>
            ))}
          </div>
          {error && <div className="status-badge status-error" style={{ marginTop: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}>⚠️ {error}</div>}
        </div>

        <div className="tool-panels">
          <div className="tool-panel">
            <span className="panel-label">Test String</span>
            <textarea className="tool-textarea" value={testText} onChange={(e) => setTestText(e.target.value)} placeholder="Enter your test text here..." spellCheck={false} />
          </div>
          <div className="tool-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="panel-label">Result</span>
              {matches.length > 0 && <span className="status-badge status-success">{matches.length} match{matches.length > 1 ? 'es' : ''}</span>}
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: '1.7', whiteSpace: 'pre-wrap', wordBreak: 'break-word', minHeight: '240px', maxHeight: '400px', overflow: 'auto', border: '1px solid var(--border-light)' }}
              dangerouslySetInnerHTML={{ __html: highlightedText || '<span style="color:var(--text-tertiary)">Highlighted matches will appear here...</span>' }} />
          </div>
        </div>

        {matches.length > 0 && (
          <div className="tool-panel full-width">
            <span className="panel-label">Match Details</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '250px', overflow: 'auto' }}>
              {matches.map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 0.75rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
                  <span style={{ color: 'var(--text-tertiary)', minWidth: '24px' }}>#{i + 1}</span>
                  <span style={{ fontWeight: 600 }}>&quot;{m.fullMatch}&quot;</span>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>index: {m.index}</span>
                  {m.groups.length > 0 && <span style={{ color: 'var(--accent-primary)', fontSize: '0.75rem' }}>groups: [{m.groups.map(g => `"${g}"`).join(', ')}]</span>}
                  <div style={{ marginLeft: 'auto' }}><CopyButton text={m.fullMatch} label="Copy" /></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
