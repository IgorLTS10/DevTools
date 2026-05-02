import Link from 'next/link';
import styles from './ToolCard.module.css';

interface ToolCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  accent: 'Purple' | 'Pink' | 'Green' | 'Blue' | 'Orange' | 'Teal';
}

export default function ToolCard({ icon, title, description, href, accent }: ToolCardProps) {
  const accentClass = styles[`accent${accent}`];

  return (
    <Link href={href} className={`${styles.card} ${accentClass}`}>
      <div className={styles.iconWrapper}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <span className={styles.arrow}>→</span>
    </Link>
  );
}
