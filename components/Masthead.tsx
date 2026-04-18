import Link from "next/link";
import styles from "./Masthead.module.css";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function Masthead(): React.ReactElement {
  const today = dateFormatter.format(new Date());

  return (
    <header className={styles.wrap}>
      <div className={styles.row}>
        <p className={styles.meta}>
          <span>{today}</span>
          <span className={styles.metaSep}>/</span>
          <span>Vol. I &middot; No. 1</span>
        </p>
        <Link href="/" className={styles.brand}>
          Sreekanth Payyavula
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <Link href="/projects" className="ink-link">
            Work
          </Link>
          <Link href="/writing" className="ink-link">
            Writing
          </Link>
          <a href="mailto:spayyavula@gmail.com" className="ink-link">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
