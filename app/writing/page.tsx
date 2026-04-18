import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { listPosts, formatPostDate } from "@/lib/writing";
import styles from "./writing.module.css";

export const metadata = {
  title: "From the Desk — Sreekanth Payyavula",
};

export default function WritingPage(): React.ReactElement {
  const posts = listPosts();

  return (
    <div className={styles.page}>
      <Masthead />
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.kicker}>Section &middot; From the Desk</p>
          <h1 className={styles.heading}>Writing.</h1>
          <p className={styles.lede}>
            Essays and notes on systems design, AI-augmented workflows, and the
            tradeoffs that do not make it into release notes. Updated as the
            draft folder demands.
          </p>
        </header>

        <ul className={styles.list}>
          {posts.map((post) => (
            <li key={post.slug} className={styles.item}>
              <div className={styles.itemMeta}>
                <span className={styles.metaKind}>{post.kind}</span>
                <span className={styles.metaDate}>
                  {formatPostDate(post.publishedAt)}
                </span>
                <span className={styles.metaRead}>
                  {post.readMinutes} min read
                </span>
              </div>
              <div className={styles.itemBody}>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <div className={styles.itemFoot}>
                  <span className="ink-link ink-link--muted">
                    Read the piece &rarr;
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Link href="/" className={`${styles.back} ink-link`}>
          &larr; Back to the front page
        </Link>
      </main>
    </div>
  );
}
