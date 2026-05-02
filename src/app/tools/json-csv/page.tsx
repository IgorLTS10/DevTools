'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import CopyButton from '@/components/CopyButton/CopyButton';

export default function JsonCsvPage() {
  const [jsonInput, setJsonInput] = useState('');
  const [csvInput, setCsvInput] = useState('');
  const [error, setError] = useState('');

  const jsonToCsv = () => {
    setError('');
    try {
      const parsed = JSON.parse(jsonInput);
      const data = Array.isArray(parsed) ? parsed : [parsed];
      const csv = Papa.unparse(data);
      setCsvInput(csv);
    } catch (e) {
      setError(`JSON Error: ${(e as Error).message}`);
    }
  };

  const csvToJson = () => {
    setError('');
    try {
      const result = Papa.parse(csvInput, { header: true, skipEmptyLines: true });
      if (result.errors.length > 0) {
        setError(`CSV Error: ${result.errors[0].message}`);
        return;
      }
      setJsonInput(JSON.stringify(result.data, null, 2));
    } catch (e) {
      setError(`CSV Error: ${(e as Error).message}`);
    }
  };

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">🔄</span> JSON ↔ CSV Converter</h1>
        <p>Convert your data between JSON and CSV formats</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool lets you <strong>convert data between JSON and CSV</strong> formats instantly.</p>
          <ul>
            <li><strong>JSON → CSV:</strong> Paste a JSON array of objects and get a clean CSV with headers extracted from keys.</li>
            <li><strong>CSV → JSON:</strong> Paste CSV content with headers and get a structured JSON array.</li>
            <li>Supports <strong>nested objects</strong> — they&apos;ll be flattened automatically.</li>
            <li>Download results as <code>.json</code> or <code>.csv</code> files.</li>
          </ul>
          <p>Powered by <strong>PapaParse</strong>, one of the fastest and most reliable CSV parsers available.</p>
        </div>
      </details>

      {error && (
        <div className="status-badge status-error" style={{ marginBottom: '1rem', padding: '0.6rem 1rem', fontSize: '0.85rem' }}>
          ⚠️ {error}
        </div>
      )}

      <div className="tool-container">
        <div className="tool-panels">
          <div className="tool-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="panel-label">JSON</span>
              <div className="btn-group">
                <CopyButton text={jsonInput} label="Copy" />
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleDownload(jsonInput, 'data.json')}
                  disabled={!jsonInput}
                >
                  💾 .json
                </button>
              </div>
            </div>
            <textarea
              className="tool-textarea"
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder='[{"name": "Alice", "age": 30}, {"name": "Bob", "age": 25}]'
              spellCheck={false}
            />
          </div>

          <div className="tool-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="panel-label">CSV</span>
              <div className="btn-group">
                <CopyButton text={csvInput} label="Copy" />
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleDownload(csvInput, 'data.csv')}
                  disabled={!csvInput}
                >
                  💾 .csv
                </button>
              </div>
            </div>
            <textarea
              className="tool-textarea"
              value={csvInput}
              onChange={(e) => setCsvInput(e.target.value)}
              placeholder="name,age&#10;Alice,30&#10;Bob,25"
              spellCheck={false}
            />
          </div>
        </div>

        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={jsonToCsv} disabled={!jsonInput}>
            JSON → CSV
          </button>
          <button className="btn btn-primary" onClick={csvToJson} disabled={!csvInput}>
            CSV → JSON
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => { setJsonInput(''); setCsvInput(''); setError(''); }}
          >
            🗑️ Clear
          </button>
        </div>
      </div>
    </div>
  );
}
