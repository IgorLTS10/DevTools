'use client';

import { useState, useMemo } from 'react';
import CopyButton from '@/components/CopyButton/CopyButton';

const BASES = [
  { id: 'bin', label: 'Binary', prefix: '0b', radix: 2, placeholder: '11010110' },
  { id: 'oct', label: 'Octal', prefix: '0o', radix: 8, placeholder: '326' },
  { id: 'dec', label: 'Decimal', prefix: '', radix: 10, placeholder: '214' },
  { id: 'hex', label: 'Hex', prefix: '0x', radix: 16, placeholder: 'D6' },
];

export default function NumberBasePage() {
  const [inputValue, setInputValue] = useState('');
  const [inputBase, setInputBase] = useState(10);

  const { conversions, error, decimalValue } = useMemo(() => {
    if (!inputValue.trim()) return { conversions: null, error: '', decimalValue: null };
    let clean = inputValue.trim();
    if (/^0[bBoOxX]/.test(clean)) clean = clean.slice(2);
    const parsed = parseInt(clean, inputBase);
    if (isNaN(parsed)) return { conversions: null, error: `Invalid number for base ${inputBase}`, decimalValue: null };
    return {
      conversions: BASES.map((b) => ({ ...b, value: parsed.toString(b.radix).toUpperCase() })),
      error: '',
      decimalValue: parsed,
    };
  }, [inputValue, inputBase]);

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">🔢</span> Number Base Converter</h1>
        <p>Convert numbers between binary, octal, decimal, and hexadecimal</p>
      </div>
      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>Convert numbers between <strong>binary (base 2)</strong>, <strong>octal (base 8)</strong>, <strong>decimal (base 10)</strong>, and <strong>hexadecimal (base 16)</strong>.</p>
          <ul>
            <li>Select the input base, type a number, and see all conversions instantly.</li>
            <li>Prefixes like <code>0x</code>, <code>0b</code>, <code>0o</code> are auto-stripped.</li>
            <li>Additional info shows bit count and safe integer check.</li>
          </ul>
        </div>
      </details>
      <div className="tool-container">
        <div className="tool-panel">
          <span className="panel-label">Input</span>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <input type="text" className="input-field" style={{ flex: 1, minWidth: '200px', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', padding: '0.75rem 1rem' }} value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder={BASES.find(b => b.radix === inputBase)?.placeholder} spellCheck={false} />
            <div className="toggle-group">
              {BASES.map((b) => (
                <button key={b.id} className={`toggle-option ${inputBase === b.radix ? 'active' : ''}`} onClick={() => setInputBase(b.radix)}>{b.label}</button>
              ))}
            </div>
          </div>
          {error && <div className="status-badge status-error" style={{ marginTop: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}>⚠️ {error}</div>}
        </div>
        {conversions && (
          <div className="tool-panels" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {conversions.map((c) => (
              <div key={c.id} className="tool-panel" style={{ borderLeft: c.radix === inputBase ? '3px solid var(--accent-primary)' : undefined }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="panel-label">{c.label} (base {c.radix})</span>
                  <CopyButton text={c.prefix + c.value} label="Copy" />
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: c.id === 'bin' ? '0.9rem' : '1.1rem', fontWeight: 600, padding: '0.5rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)', wordBreak: 'break-all', textAlign: 'center' }}>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>{c.prefix}</span>{c.value}
                </div>
              </div>
            ))}
          </div>
        )}
        {decimalValue !== null && (
          <div className="tool-panel" style={{ alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <span className="status-badge status-info">Decimal: {decimalValue.toLocaleString()}</span>
              <span className="status-badge status-info">Bits: {decimalValue.toString(2).length}</span>
              <span className="status-badge status-info">Safe integer: {decimalValue <= Number.MAX_SAFE_INTEGER ? '✓' : '✗'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
