import styles from "./page.module.css";
import ToolCard from "@/components/ToolCard/ToolCard";

const tools = [
  {
    icon: "🔄",
    title: "JSON ↔ CSV",
    description: "Easily convert your data between JSON and CSV formats. Supports nested objects and arrays.",
    href: "/tools/json-csv",
    accent: "Purple" as const,
  },
  {
    icon: "🔐",
    title: "Base64 Encoder / Decoder",
    description: "Encode and decode text to Base64 in one click. Perfect for tokens, images and binary data.",
    href: "/tools/base64",
    accent: "Pink" as const,
  },
  {
    icon: "📝",
    title: "Text Diff",
    description: "Compare two texts side by side and visualize differences with clear color coding.",
    href: "/tools/text-diff",
    accent: "Green" as const,
  },
  {
    icon: "🎯",
    title: "Regex Tester",
    description: "Test your regular expressions in real time with match highlighting and capture group extraction.",
    href: "/tools/regex-tester",
    accent: "Blue" as const,
  },
  {
    icon: "✨",
    title: "Code Formatter",
    description: "Automatically format your JS, TS, JSON, HTML and CSS code with built-in Prettier support.",
    href: "/tools/code-formatter",
    accent: "Orange" as const,
  },
  {
    icon: "📄",
    title: "Lorem Ipsum Generator",
    description: "Generate placeholder text in a few clicks. Choose the number of paragraphs, sentences or words.",
    href: "/tools/lorem-ipsum",
    accent: "Teal" as const,
  },
  {
    icon: "🎨",
    title: "Color Converter",
    description: "Convert colors between HEX, RGB, and HSL formats with a live visual preview.",
    href: "/tools/color-converter",
    accent: "Pink" as const,
  },
  {
    icon: "🔑",
    title: "Hash Generator",
    description: "Generate MD5, SHA-1, SHA-256 and SHA-512 hashes from any text input instantly.",
    href: "/tools/hash-generator",
    accent: "Purple" as const,
  },
  {
    icon: "🔢",
    title: "Number Base Converter",
    description: "Convert numbers between binary, octal, decimal and hexadecimal bases.",
    href: "/tools/number-base",
    accent: "Blue" as const,
  },
  {
    icon: "📊",
    title: "Markdown Preview",
    description: "Write Markdown on the left, see the rendered HTML preview on the right in real time.",
    href: "/tools/markdown-preview",
    accent: "Green" as const,
  },
];

export default function HomePage() {
  return (
    <div className={styles.homePage}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Your <span className={styles.heroGradient}>DevTools</span> in one place
        </h1>
        <p className={styles.heroSubtitle}>
          A collection of essential developer utilities, gathered in a modern and intuitive interface.
        </p>
      </div>

      <div className={styles.toolsGrid}>
        {tools.map((tool) => (
          <ToolCard key={tool.href} {...tool} />
        ))}
      </div>

      <div className={styles.statsBar}>
        <div className={styles.statItem}>
          <div className={styles.statValue}>10</div>
          <div className={styles.statLabel}>Tools</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>100%</div>
          <div className={styles.statLabel}>Free</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>0</div>
          <div className={styles.statLabel}>Tracking</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>∞</div>
          <div className={styles.statLabel}>Uses</div>
        </div>
      </div>
    </div>
  );
}
