'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

interface NavItem {
  icon: string;
  label: string;
  href: string;
}

const tools: NavItem[] = [
  { icon: '🔄', label: 'JSON ↔ CSV', href: '/tools/json-csv' },
  { icon: '🔐', label: 'Base64 Encoder', href: '/tools/base64' },
  { icon: '📝', label: 'Text Diff', href: '/tools/text-diff' },
  { icon: '🎯', label: 'Regex Tester', href: '/tools/regex-tester' },
  { icon: '✨', label: 'Code Formatter', href: '/tools/code-formatter' },
  { icon: '📄', label: 'Lorem Ipsum', href: '/tools/lorem-ipsum' },
  { icon: '🎨', label: 'Color Converter', href: '/tools/color-converter' },
  { icon: '🔑', label: 'Hash Generator', href: '/tools/hash-generator' },
  { icon: '🔢', label: 'Number Base', href: '/tools/number-base' },
  { icon: '📊', label: 'Markdown Preview', href: '/tools/markdown-preview' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className={styles.mobileToggle}
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? '✕' : '☰'}
      </button>

      <div
        className={`${styles.overlay} ${open ? styles.visible : ''}`}
        onClick={() => setOpen(false)}
      />

      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`}>
        <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
          <div className={styles.logoIcon}>⚡</div>
          <div>
            <div className={styles.logoText}>DevTools</div>
            <div className={styles.logoSub}>Dashboard</div>
          </div>
        </Link>

        <nav className={styles.nav}>
          <div className={styles.navSection}>
            <div className={styles.navSectionTitle}>Navigation</div>
            <Link
              href="/"
              className={`${styles.navLink} ${pathname === '/' ? styles.active : ''}`}
              onClick={() => setOpen(false)}
            >
              <span className={styles.navIcon}>🏠</span>
              <span className={styles.navLabel}>Home</span>
            </Link>
          </div>

          <div className={styles.navSection}>
            <div className={styles.navSectionTitle}>Tools</div>
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className={`${styles.navLink} ${pathname === tool.href ? styles.active : ''}`}
                onClick={() => setOpen(false)}
              >
                <span className={styles.navIcon}>{tool.icon}</span>
                <span className={styles.navLabel}>{tool.label}</span>
              </Link>
            ))}
          </div>
        </nav>

        <div className={styles.footer}>
          <div className={styles.footerText}>DevTools v1.0 — Made with ❤️</div>
        </div>
      </aside>
    </>
  );
}
