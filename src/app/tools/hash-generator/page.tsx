'use client';

import { useState, useCallback } from 'react';
import CopyButton from '@/components/CopyButton/CopyButton';

async function computeHash(algorithm: string, text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

const ALGORITHMS = [
  { id: 'SHA-1', label: 'SHA-1', description: 'Legacy, 40 hex chars' },
  { id: 'SHA-256', label: 'SHA-256', description: 'Recommended, 64 hex chars' },
  { id: 'SHA-384', label: 'SHA-384', description: 'Extended, 96 hex chars' },
  { id: 'SHA-512', label: 'SHA-512', description: 'Maximum security, 128 hex chars' },
];

interface HashResult {
  algorithm: string;
  hash: string;
}

export default function HashGeneratorPage() {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<HashResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [uppercase, setUppercase] = useState(false);

  const generateHashes = useCallback(async () => {
    if (!input) return;
    setLoading(true);
    try {
      const hashes = await Promise.all(
        ALGORITHMS.map(async (algo) => ({
          algorithm: algo.label,
          hash: await computeHash(algo.id, input),
        }))
      );
      setResults(hashes);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [input]);

  const handleInputChange = (text: string) => {
    setInput(text);
    if (text === '') setResults([]);
  };

  const formatHash = (hash: string) => uppercase ? hash.toUpperCase() : hash;

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">🔑</span> Hash Generator</h1>
        <p>Generate cryptographic hashes from any text</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool generates <strong>cryptographic hash digests</strong> from your text input using the Web Crypto API.</p>
          <ul>
            <li><strong>SHA-1:</strong> 160-bit hash (40 hex chars) — legacy, avoid for security-critical use.</li>
            <li><strong>SHA-256:</strong> 256-bit hash (64 hex chars) — the most widely used secure hash.</li>
            <li><strong>SHA-384:</strong> 384-bit hash (96 hex chars) — extended security variant.</li>
            <li><strong>SHA-512:</strong> 512-bit hash (128 hex chars) — maximum security hash.</li>
          </ul>
          <p>All hashing is done <strong>client-side</strong> using your browser&apos;s built-in <code>crypto.subtle</code> API. No data is ever sent to a server.</p>
        </div>
      </details>

      <div className="tool-container">
        <div className="tool-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="panel-label">Input Text</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
              {input.length} chars · {new TextEncoder().encode(input).length} bytes
            </span>
          </div>
          <textarea
            className="tool-textarea"
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Enter text to hash..."
            spellCheck={false}
            style={{ minHeight: '120px' }}
          />
        </div>

        <div className="btn-group" style={{ justifyContent: 'center', alignItems: 'center' }}>
          <button className="btn btn-primary" onClick={generateHashes} disabled={!input || loading}>
            {loading ? '⏳ Hashing...' : '🔑 Generate Hashes'}
          </button>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} />
            Uppercase
          </label>
          <button className="btn btn-secondary" onClick={() => { setInput(''); setResults([]); }}>
            🗑️ Clear
          </button>
        </div>

        {results.length > 0 && (
          <div className="tool-panel">
            <span className="panel-label">Hash Results</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {results.map((result) => (
                <div key={result.algorithm} style={{
                  padding: '0.85rem 1rem', background: 'var(--bg-input)',
                  borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--accent-primary)' }}>{result.algorithm}</span>
                    <CopyButton text={formatHash(result.hash)} label="Copy" />
                  </div>
                  <code style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-primary)',
                    wordBreak: 'break-all', lineHeight: '1.6',
                  }}>
                    {formatHash(result.hash)}
                  </code>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
