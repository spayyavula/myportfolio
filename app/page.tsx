import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { listPosts, formatPostDate } from "@/lib/writing";
import styles from "./page.module.css";

export default function Home(): React.ReactElement {
  const posts = listPosts().slice(0, 4);
  const year = new Date().getFullYear();

  return (
    <div className={styles.page}>
      <Masthead />

      {/* === Hero =========================================================== */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroHead}>
            <p className={styles.kicker}>
              A Portfolio &middot; Vol. I &middot; GenAI &times; ERP
            </p>
            <h1 className={styles.headline}>
              Engineering AI into the systems that <em>already</em> run the
              world.
            </h1>

            <hr className={styles.ruleDouble} />
            <div className={styles.byline}>
              <span className={styles.bylineBy}>
                By <strong>Sreekanth Payyavula</strong>
              </span>
              <span>Senior Engineering Manager, Walmart Global Tech</span>
              <span>San Jose, CA</span>
              <span>Updated April 2026</span>
            </div>
            <hr className={styles.rule} />

            <p className={`${styles.lede} dropcap`}>
              This is a working index of the software I have built, the
              systems I have rescued, and the ideas I keep coming back to. By
              day I lead engineering at Walmart Global Tech on GenAI and ERP
              modernization; independently I run <em>SAALR</em>, a studio on
              the same frontier for teams that do not have a Walmart to do it
              for them. The bias across both surfaces is for software that
              outlives its first launch &mdash; typed interfaces, honest
              errors, and AI that earns its keep by disappearing into a
              workflow rather than announcing itself.
            </p>
            <p className={styles.ledeTwo}>
              Below you will find eight projects organized from
              pre-launch products down to open-source research, followed by
              half a dozen essays on the disciplines that make the shipping
              work possible. Some are written for the next engineer who
              inherits the system; some are written for the next client who
              wants to know how I think. None of them are launch copy.
            </p>
          </div>
        </div>
      </section>

      {/* === Section 01 — Recent Work ======================================= */}
      <section className={styles.work}>
        <div className={styles.container}>
          <div className={styles.workHead}>
            <div className={styles.sectionLabel}>
              <span>&sect; 01 &mdash; Recent Work</span>
              <span>Updated quarterly</span>
            </div>
            <h2 className={styles.workHeadline}>
              Where generative AI meets the enterprise backbone.
            </h2>
          </div>

          <div className={styles.workGrid}>
            <article className={styles.workFeature}>
              <p className={styles.kicker}>
                Featured &middot; Studio &middot; Founder
              </p>
              <h3>
                <a
                  href="https://www.saalr.io"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ink-link"
                >
                  SAALR &mdash; GenAI, meet the ERP backbone.
                </a>
              </h3>
              <p>
                An independent studio and toolkit for bringing generative AI
                to the ERP systems that actually run the global supply chain.
                Migration accelerators, agent-assisted customization, and a
                frank take on what &ldquo;enterprise AI&rdquo; means when the
                data is forty years old and the business has been running on
                it the whole time.
              </p>
              <p>
                The studio was started after watching the same pattern play
                out in three separate enterprise programs: the vendor demo
                works on clean schema, the pilot works on a blessed slice of
                production, and the rollout dies quietly when it meets the
                full graph of customizations, permissions, and forty years of
                accumulated exceptions. SAALR starts from the full graph.
              </p>
              <div className={styles.workFeatureMeta}>
                <span>Filed &middot; GenAI &middot; ERP</span>
                <span>Founder &middot; 2024&mdash;</span>
                <a
                  href="https://www.saalr.io"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ink-link"
                >
                  Visit saalr.io &rarr;
                </a>
              </div>
            </article>

            <aside className={styles.workSide}>
              <div className={styles.workSideItem}>
                <p className={styles.workSideKicker}>
                  Day job &middot; Walmart Global Tech
                </p>
                <h4 className={styles.workSideHead}>
                  Shipping AI across a Fortune&nbsp;1 engineering org.
                </h4>
                <p className={styles.workSideBody}>
                  Engineering manager for platform teams rolling GenAI into
                  procurement, operations, and internal tooling at the scale
                  of the world&rsquo;s largest retailer. The interesting
                  constraints are the ones you only see at that scale:
                  regulated data, audit-grade traceability, and a change
                  surface where a week of the wrong rollout can be measured
                  in basis points of gross margin.
                </p>
              </div>
              <div className={styles.workSideItem}>
                <p className={styles.workSideKicker}>Open for</p>
                <h4 className={styles.workSideHead}>
                  Advisory and select engagements, Q3 2026.
                </h4>
                <p className={styles.workSideBody}>
                  AI strategy, enterprise modernization programs, and
                  engineering org design. Independent scope, Walmart-grade
                  discipline. Typical engagements range from a three-week
                  architecture review to a quarter of embedded technical
                  leadership on a program that has stalled between pilot and
                  production.
                </p>
              </div>
              <div className={styles.workSideItem}>
                <p className={styles.workSideKicker}>
                  Writing &middot; Recent
                </p>
                <h4 className={styles.workSideHead}>
                  The grammar of enterprise software.
                </h4>
                <p className={styles.workSideBody}>
                  A running thread across recent essays: the difference
                  between a tool people use and one they work around is not
                  features, it is the vocabulary the interface lets them
                  speak. Short, practical, and written against a decade of
                  watching the same mistakes travel between industries.
                </p>
              </div>
            </aside>
          </div>

          <Link href="/projects" className={`${styles.workCta} ink-link`}>
            View the complete index &rarr;
          </Link>
        </div>
      </section>

      {/* === Section 02 — From the Desk ===================================== */}
      <section className={styles.desk}>
        <div className={styles.deskInner}>
          <div className={styles.deskHead}>
            <div className={styles.sectionLabel}>
              <span>&sect; 02 &mdash; From the Desk</span>
              <span>
                {String(posts.length).padStart(2, "0")} entries on file
              </span>
            </div>
            <h2 className={styles.deskHeadline}>
              Notes from the draft folder.
            </h2>
          </div>

          <ul className={styles.deskList}>
            {posts.map((post) => (
              <li key={post.slug} className={styles.deskItem}>
                <div className={styles.deskItemMeta}>
                  <strong>{post.kind}</strong>
                  <span>{formatPostDate(post.publishedAt)}</span>
                </div>
                <div>
                  <div className={styles.deskItemTitle}>{post.title}</div>
                  <p className={styles.deskItemExcerpt}>{post.excerpt}</p>
                </div>
                <span className={styles.deskItemRead}>
                  {post.readMinutes} min
                </span>
              </li>
            ))}
          </ul>

          <Link href="/writing" className={`${styles.deskCta} ink-link`}>
            Read the full desk &rarr;
          </Link>
        </div>
      </section>

      {/* === Section 03 — The Dossier ======================================= */}
      <section className={styles.dossier}>
        <div className={styles.container}>
          <div className={styles.dossierHead}>
            <div className={styles.sectionLabel}>
              <span>&sect; 03 &mdash; The Dossier</span>
              <span>File No. 001</span>
            </div>
            <h2 className={styles.dossierHeadline}>
              For hire, with taste.
            </h2>
          </div>

          <div className={styles.dossierGrid}>
            <div className={styles.dossierProse}>
              <p>
                A decade-plus shipping enterprise software at Fortune 1 scale,
                with a through-line of systems that outlive their first
                ambitions. The day job is <em>Walmart Global Tech</em>, where
                I lead engineering on GenAI adoption across procurement,
                operations, and ERP modernization programs. Independently,
                <em> SAALR</em> is the studio I run for the same class of
                problem, applied to teams that do not have a Walmart to do it
                for them.
              </p>
              <p>
                The projects on this page span a wider lens: an electronics
                PLM built for the way hardware actually ships, a graph-native
                wiki in pre-launch, a recruiting workflow for lean teams, an
                options-trading academy that commits to free forever, a
                learning platform for campus-scale tutoring, a peer-to-peer
                skills marketplace, and a pair of open-source studies in
                agent orchestration and voice. Some are shipping; some are
                pre-launch; all are serious.
              </p>
              <p>
                IIM Calcutta alum, with certifications across AWS DevOps and
                Databricks, a posture I keep current because the shape of
                &ldquo;enterprise AI&rdquo; keeps moving underneath the
                industry it is being sold into. My bias is against software
                that announces itself: I&rsquo;d rather ship an interface that
                disappears into a workflow than a dashboard that demands
                attention. The boring parts &mdash; auth, ergonomics, error
                shapes, the tiny decisions nobody will screenshot for a deck
                &mdash; are where the real craft shows up.
              </p>
              <p>
                Based in San Jose. Open to advisory and select engagements
                starting Q3 2026 &mdash; typically AI strategy, enterprise
                modernization programs, and engineering organization design.
                For everything else, the email and GitHub below are the
                fastest path.
              </p>
            </div>

            <ul className={styles.dossierList}>
              <li className={styles.dossierRow}>
                <span className={styles.dossierKey}>Email</span>
                <a
                  href="mailto:spayyavula@gmail.com"
                  className={`${styles.dossierValue} ink-link ink-link--muted`}
                >
                  spayyavula@gmail.com
                </a>
                <span className={styles.dossierArrow}>&rarr;</span>
              </li>
              <li className={styles.dossierRow}>
                <span className={styles.dossierKey}>GitHub</span>
                <a
                  href="https://github.com/spayyavula"
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`${styles.dossierValue} ink-link ink-link--muted`}
                >
                  github.com/spayyavula
                </a>
                <span className={styles.dossierArrow}>&rarr;</span>
              </li>
              <li className={styles.dossierRow}>
                <span className={styles.dossierKey}>LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/sreekanthconnect"
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`${styles.dossierValue} ink-link ink-link--muted`}
                >
                  /in/sreekanthconnect
                </a>
                <span className={styles.dossierArrow}>&rarr;</span>
              </li>
              <li className={styles.dossierRow}>
                <span className={styles.dossierKey}>Studio</span>
                <a
                  href="https://www.saalr.io"
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`${styles.dossierValue} ink-link ink-link--muted`}
                >
                  saalr.io
                </a>
                <span className={styles.dossierArrow}>&rarr;</span>
              </li>
              <li className={styles.dossierRow}>
                <span className={styles.dossierKey}>Personal</span>
                <a
                  href="https://sreekanthconnect.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`${styles.dossierValue} ink-link ink-link--muted`}
                >
                  sreekanthconnect.com
                </a>
                <span className={styles.dossierArrow}>&rarr;</span>
              </li>
              <li className={styles.dossierRow}>
                <span className={styles.dossierKey}>Status</span>
                <span className={styles.dossierValue}>
                  Open &middot; Q3 2026
                </span>
                <span className={styles.dossierArrow}></span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* === Footer colophon =============================================== */}
      <footer className={styles.container}>
        <div className={styles.colophon}>
          <span>
            &copy; {year} Sreekanth Payyavula &middot; Set in Instrument Serif,
            Inter, JetBrains Mono
          </span>
          <span>Composed in Next.js &middot; Served by Vercel</span>
        </div>
      </footer>
    </div>
  );
}
