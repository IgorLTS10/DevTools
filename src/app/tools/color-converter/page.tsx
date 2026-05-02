'use client';

import { useState, useCallback } from 'react';
import CopyButton from '@/components/CopyButton/CopyButton';

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map(c => c + c).join('')
    : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  h /= 360; s /= 100; l /= 100;
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return {
    r: Math.round(hue2rgb(p, q, h + 1/3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1/3) * 255),
  };
}

export default function ColorConverterPage() {
  const [hex, setHex] = useState('#7C3AED');
  const [r, setR] = useState(124);
  const [g, setG] = useState(58);
  const [b, setB] = useState(237);
  const [h, setH] = useState(264);
  const [s, setS] = useState(78);
  const [l, setL] = useState(58);

  const updateFromHex = useCallback((val: string) => {
    setHex(val);
    const rgb = hexToRgb(val);
    if (rgb) {
      setR(rgb.r); setG(rgb.g); setB(rgb.b);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      setH(hsl.h); setS(hsl.s); setL(hsl.l);
    }
  }, []);

  const updateFromRgb = useCallback((nr: number, ng: number, nb: number) => {
    setR(nr); setG(ng); setB(nb);
    setHex(rgbToHex(nr, ng, nb));
    const hsl = rgbToHsl(nr, ng, nb);
    setH(hsl.h); setS(hsl.s); setL(hsl.l);
  }, []);

  const updateFromHsl = useCallback((nh: number, ns: number, nl: number) => {
    setH(nh); setS(ns); setL(nl);
    const rgb = hslToRgb(nh, ns, nl);
    setR(rgb.r); setG(rgb.g); setB(rgb.b);
    setHex(rgbToHex(rgb.r, rgb.g, rgb.b));
  }, []);

  const colorStr = hex.length >= 4 ? hex : '#000000';
  const rgbStr = `rgb(${r}, ${g}, ${b})`;
  const hslStr = `hsl(${h}, ${s}%, ${l}%)`;

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">🎨</span> Color Converter</h1>
        <p>Convert colors between HEX, RGB, and HSL formats</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool lets you <strong>convert colors</strong> between the three most common formats used in web development.</p>
          <ul>
            <li><strong>HEX:</strong> The classic 6-digit hexadecimal format (e.g. <code>#7C3AED</code>).</li>
            <li><strong>RGB:</strong> Red, Green, Blue values from 0–255 (e.g. <code>rgb(124, 58, 237)</code>).</li>
            <li><strong>HSL:</strong> Hue (0–360°), Saturation (0–100%), Lightness (0–100%) — more intuitive for picking colors.</li>
            <li>Edit any format and the others <strong>update automatically</strong>. Use the color picker for quick selection.</li>
          </ul>
        </div>
      </details>

      <div className="tool-container">
        {/* Color Preview */}
        <div className="tool-panel" style={{ alignItems: 'center' }}>
          <span className="panel-label">Preview</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{
              width: '120px', height: '120px', borderRadius: 'var(--radius-xl)',
              background: colorStr, border: '3px solid rgba(255,255,255,0.8)',
              boxShadow: `0 8px 32px ${colorStr}44`, transition: 'all 0.3s ease',
            }} />
            <input type="color" value={colorStr} onChange={(e) => updateFromHex(e.target.value)}
              style={{ width: '50px', height: '50px', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', background: 'none' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="status-badge status-info">{hex}</span>
                <CopyButton text={hex} label="Copy" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="status-badge status-info">{rgbStr}</span>
                <CopyButton text={rgbStr} label="Copy" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="status-badge status-info">{hslStr}</span>
                <CopyButton text={hslStr} label="Copy" />
              </div>
            </div>
          </div>
        </div>

        <div className="tool-panels" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
          {/* HEX */}
          <div className="tool-panel">
            <span className="panel-label">HEX</span>
            <input type="text" className="input-field" value={hex} onChange={(e) => updateFromHex(e.target.value)}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', textAlign: 'center' }} spellCheck={false} />
          </div>

          {/* RGB */}
          <div className="tool-panel">
            <span className="panel-label">RGB</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'R', value: r, color: '#EF4444', set: (v: number) => updateFromRgb(v, g, b) },
                { label: 'G', value: g, color: '#22C55E', set: (v: number) => updateFromRgb(r, v, b) },
                { label: 'B', value: b, color: '#3B82F6', set: (v: number) => updateFromRgb(r, g, v) },
              ].map(({ label, value, color, set }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, color, width: '16px', fontSize: '0.85rem' }}>{label}</span>
                  <input type="range" min={0} max={255} value={value} onChange={(e) => set(Number(e.target.value))}
                    style={{ flex: 1, accentColor: color }} />
                  <input type="number" className="input-field" min={0} max={255} value={value}
                    onChange={(e) => set(Math.max(0, Math.min(255, Number(e.target.value))))}
                    style={{ width: '55px', textAlign: 'center', fontSize: '0.8rem' }} />
                </div>
              ))}
            </div>
          </div>

          {/* HSL */}
          <div className="tool-panel">
            <span className="panel-label">HSL</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'H', value: h, max: 360, unit: '°', set: (v: number) => updateFromHsl(v, s, l) },
                { label: 'S', value: s, max: 100, unit: '%', set: (v: number) => updateFromHsl(h, v, l) },
                { label: 'L', value: l, max: 100, unit: '%', set: (v: number) => updateFromHsl(h, s, v) },
              ].map(({ label, value, max, unit, set }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-secondary)', width: '16px', fontSize: '0.85rem' }}>{label}</span>
                  <input type="range" min={0} max={max} value={value} onChange={(e) => set(Number(e.target.value))}
                    style={{ flex: 1, accentColor: 'var(--accent-primary)' }} />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', width: '40px', textAlign: 'right' }}>{value}{unit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
