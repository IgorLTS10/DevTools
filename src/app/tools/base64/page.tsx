'use client';

import { useState } from 'react';
import CopyButton from '@/components/CopyButton/CopyButton';

export default function Base64Page() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [error, setError] = useState('');

  const handleConvert = () => {
    setError('');
    try {
      if (mode === 'encode') {
        const encoded = btoa(
          encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, p1) =>
            String.fromCharCode(parseInt(p1, 16))
          )
        );
        setOutput(encoded);
      } else {
        const decoded = decodeURIComponent(
          Array.from(atob(input), (c) =>
            '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
          ).join('')
        );
        setOutput(decoded);
      }
    } catch {
      setError(mode === 'encode'
        ? 'Encoding error. Please check your input text.'
        : 'Decoding error. The input is not valid Base64.'
      );
    }
  };

  const handleSwap = () => {
    setInput(output);
    setOutput('');
    setMode(mode === 'encode' ? 'decode' : 'encode');
    setError('');
  };

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">🔐</span> Base64 Encoder / Decoder</h1>
        <p>Encode and decode text to and from Base64</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p><strong>Base64</strong> is a binary-to-text encoding scheme that represents binary data in an ASCII string format.</p>
          <ul>
            <li><strong>Encode:</strong> Converts plain text into a Base64-encoded string. Useful for embedding data in URLs, emails, or JSON.</li>
            <li><strong>Decode:</strong> Converts a Base64 string back into readable plain text.</li>
            <li>Fully supports <strong>Unicode characters</strong> (emojis, accented letters, CJK, etc.).</li>
            <li>Use the <strong>Swap</strong> button to quickly switch between encode and decode modes.</li>
          </ul>
          <p>Common use cases: encoding API tokens, embedding images as <code>data:</code> URIs, transferring binary data over text-only channels.</p>
        </div>
      </details>

      <div className="tool-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="toggle-group">
            <button
              className={`toggle-option ${mode === 'encode' ? 'active' : ''}`}
              onClick={() => { setMode('encode'); setError(''); }}
            >
              Encode
            </button>
            <button
              className={`toggle-option ${mode === 'decode' ? 'active' : ''}`}
              onClick={() => { setMode('decode'); setError(''); }}
            >
              Decode
            </button>
          </div>

          <button className="btn btn-secondary btn-sm" onClick={handleSwap} disabled={!output}>
            🔄 Swap
          </button>
        </div>

        {error && (
          <div className="status-badge status-error" style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}>
            ⚠️ {error}
          </div>
        )}

        <div className="tool-panels">
          <div className="tool-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="panel-label">
                {mode === 'encode' ? 'Plain Text' : 'Base64 Input'}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                {input.length} chars
              </span>
            </div>
            <textarea
              className="tool-textarea"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Paste Base64 to decode...'}
              spellCheck={false}
            />
          </div>

          <div className="tool-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="panel-label">
                {mode === 'encode' ? 'Base64 Output' : 'Decoded Text'}
              </span>
              <div className="btn-group">
                <CopyButton text={output} />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                  {output.length} chars
                </span>
              </div>
            </div>
            <textarea
              className="tool-textarea"
              value={output}
              readOnly
              placeholder="Result will appear here..."
              spellCheck={false}
            />
          </div>
        </div>

        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={handleConvert} disabled={!input}>
            {mode === 'encode' ? '🔒 Encode' : '🔓 Decode'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => { setInput(''); setOutput(''); setError(''); }}
          >
            🗑️ Clear
          </button>
        </div>
      </div>
    </div>
  );
}
