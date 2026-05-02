'use client';

import { useState, useMemo } from 'react';
import * as Diff from 'diff';

export default function TextDiffPage() {
  const [textA, setTextA] = useState('');
  const [textB, setTextB] = useState('');
  const [diffMode, setDiffMode] = useState<'chars' | 'words' | 'lines'>('lines');

  const diffResult = useMemo(() => {
    if (!textA && !textB) return null;
    switch (diffMode) {
      case 'chars':
        return Diff.diffChars(textA, textB);
      case 'words':
        return Diff.diffWords(textA, textB);
      case 'lines':
        return Diff.diffLines(textA, textB);
    }
  }, [textA, textB, diffMode]);

  const stats = useMemo(() => {
    if (!diffResult) return { added: 0, removed: 0, unchanged: 0 };
    let added = 0, removed = 0, unchanged = 0;
    diffResult.forEach((part) => {
      const count = part.count || 0;
      if (part.added) added += count;
      else if (part.removed) removed += count;
      else unchanged += count;
    });
    return { added, removed, unchanged };
  }, [diffResult]);

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">📝</span> Text Diff</h1>
        <p>Compare two texts and visualize the differences</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool computes the <strong>difference between two texts</strong> and highlights what changed.</p>
          <ul>
            <li><strong>Lines mode:</strong> Compares text line by line — best for code and structured content.</li>
            <li><strong>Words mode:</strong> Compares word by word — ideal for prose and documentation.</li>
            <li><strong>Characters mode:</strong> Compares character by character — useful for spotting typos.</li>
            <li><span style={{color: '#059669'}}>Green</span> = added content, <span style={{color: '#DC2626'}}>Red (strikethrough)</span> = removed content.</li>
          </ul>
          <p>Powered by the <strong>jsdiff</strong> library, the same diffing engine used by many popular tools.</p>
        </div>
      </details>

      <div className="tool-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="toggle-group">
            <button
              className={`toggle-option ${diffMode === 'lines' ? 'active' : ''}`}
              onClick={() => setDiffMode('lines')}
            >
              Lines
            </button>
            <button
              className={`toggle-option ${diffMode === 'words' ? 'active' : ''}`}
              onClick={() => setDiffMode('words')}
            >
              Words
            </button>
            <button
              className={`toggle-option ${diffMode === 'chars' ? 'active' : ''}`}
              onClick={() => setDiffMode('chars')}
            >
              Characters
            </button>
          </div>

          {diffResult && (
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <span className="status-badge status-success">+{stats.added} added</span>
              <span className="status-badge status-error">−{stats.removed} removed</span>
              <span className="status-badge status-info">={stats.unchanged} unchanged</span>
            </div>
          )}
        </div>

        <div className="tool-panels">
          <div className="tool-panel">
            <span className="panel-label">Original Text</span>
            <textarea
              className="tool-textarea"
              value={textA}
              onChange={(e) => setTextA(e.target.value)}
              placeholder="Paste the original text here..."
              spellCheck={false}
            />
          </div>

          <div className="tool-panel">
            <span className="panel-label">Modified Text</span>
            <textarea
              className="tool-textarea"
              value={textB}
              onChange={(e) => setTextB(e.target.value)}
              placeholder="Paste the modified text here..."
              spellCheck={false}
            />
          </div>
        </div>

        {diffResult && (textA || textB) && (
          <div className="tool-panel full-width">
            <span className="panel-label">Diff Result</span>
            <div
              style={{
                padding: '1rem',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                lineHeight: '1.7',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                maxHeight: '400px',
                overflow: 'auto',
                border: '1px solid var(--border-light)',
              }}
            >
              {diffResult.map((part, i) => (
                <span
                  key={i}
                  style={{
                    background: part.added
                      ? 'rgba(16, 185, 129, 0.15)'
                      : part.removed
                      ? 'rgba(239, 68, 68, 0.12)'
                      : 'transparent',
                    color: part.added
                      ? '#059669'
                      : part.removed
                      ? '#DC2626'
                      : 'inherit',
                    textDecoration: part.removed ? 'line-through' : 'none',
                    borderRadius: '2px',
                    padding: part.added || part.removed ? '1px 2px' : '0',
                  }}
                >
                  {part.value}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button
            className="btn btn-secondary"
            onClick={() => { setTextA(''); setTextB(''); }}
          >
            🗑️ Clear All
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => { const tmp = textA; setTextA(textB); setTextB(tmp); }}
          >
            🔄 Swap
          </button>
        </div>
      </div>
    </div>
  );
}
