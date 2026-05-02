'use client';

import { useState, useMemo } from 'react';
import { marked } from 'marked';
import CopyButton from '@/components/CopyButton/CopyButton';

const DEFAULT_MD = `# Hello, Markdown! 👋

This is a **live preview** of your Markdown content.

## Features

- **Bold** and *italic* text
- [Links](https://example.com)
- Inline \`code\` and code blocks

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Lists

1. First item
2. Second item
3. Third item

> Blockquotes look great too!

---

| Column A | Column B |
|----------|----------|
| Cell 1   | Cell 2   |
| Cell 3   | Cell 4   |
`;

export default function MarkdownPreviewPage() {
  const [markdown, setMarkdown] = useState(DEFAULT_MD);

  const html = useMemo(() => {
    try {
      return marked.parse(markdown, { async: false }) as string;
    } catch {
      return '<p style="color:red">Error parsing Markdown</p>';
    }
  }, [markdown]);

  const wordCount = markdown.split(/\s+/).filter(Boolean).length;
  const lineCount = markdown.split('\n').length;

  return (
    <div className="tool-page">
      <div className="tool-header">
        <h1><span className="icon">📊</span> Markdown Preview</h1>
        <p>Write Markdown and see the rendered preview in real time</p>
      </div>

      <details className="tool-about">
        <summary>💡 How does this tool work?</summary>
        <div className="about-content">
          <p>This tool renders <strong>Markdown</strong> into HTML in real time as you type.</p>
          <ul>
            <li>Supports <strong>headings, bold, italic, links, images, lists, tables, blockquotes</strong> and more.</li>
            <li>Fenced <strong>code blocks</strong> with language hints are rendered properly.</li>
            <li>Uses the <strong>marked</strong> library — fast, spec-compliant, and battle-tested.</li>
            <li>Copy the generated <strong>HTML output</strong> for use in your projects.</li>
          </ul>
        </div>
      </details>

      <div className="tool-container">
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span className="status-badge status-info">{wordCount} words</span>
          <span className="status-badge status-info">{lineCount} lines</span>
          <div style={{ marginLeft: 'auto' }}>
            <CopyButton text={html} label="Copy HTML" />
          </div>
        </div>

        <div className="tool-panels">
          <div className="tool-panel">
            <span className="panel-label">Markdown</span>
            <textarea
              className="tool-textarea"
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              placeholder="Write your Markdown here..."
              spellCheck={false}
              style={{ minHeight: '500px', resize: 'vertical' }}
            />
          </div>

          <div className="tool-panel">
            <span className="panel-label">Preview</span>
            <div
              className="markdown-body"
              dangerouslySetInnerHTML={{ __html: html }}
              style={{
                padding: '1.25rem',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-light)',
                minHeight: '500px',
                maxHeight: '700px',
                overflow: 'auto',
                lineHeight: '1.7',
                fontSize: '0.9rem',
              }}
            />
          </div>
        </div>

        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={() => setMarkdown('')}>
            🗑️ Clear
          </button>
          <button className="btn btn-secondary" onClick={() => setMarkdown(DEFAULT_MD)}>
            🔄 Reset Example
          </button>
        </div>
      </div>
    </div>
  );
}
