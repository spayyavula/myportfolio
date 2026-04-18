import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { listProjects, type Project } from "@/lib/projects";
import styles from "./projects.module.css";

export const metadata = {
  title: "The Work — Sreekanth Payyavula",
};

interface ProjectItemProps {
  project: Project;
}

function ProjectItem({ project }: ProjectItemProps): React.ReactElement {
  const primaryTag = project.tags[0] ?? "Project";
  return (
    <li className={styles.item}>
      <p className={styles.itemKicker}>{primaryTag}</p>
      <h3 className={styles.itemHead}>{project.title}</h3>
      <p className={styles.itemBody}>{project.summary}</p>
      {project.details && (
        <p className={styles.itemDetails}>{project.details}</p>
      )}
      {project.tags.length > 1 && (
        <div className={styles.tags}>
          {project.tags.slice(1).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      )}
      {(project.repoUrl || project.liveUrl) && (
        <div className={styles.itemFoot}>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="ink-link ink-link--muted"
            >
              Source
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="ink-link ink-link--muted"
            >
              Live
            </a>
          )}
        </div>
      )}
    </li>
  );
}

export default function ProjectsPage(): React.ReactElement {
  const projects = listProjects();
  const [featured, ...rest] = projects;

  return (
    <div className={styles.page}>
      <Masthead />
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.kicker}>Section &middot; The Work</p>
          <h1 className={styles.heading}>Selected works.</h1>
          <hr className={styles.ruleDouble} />
          <p className={styles.subBy}>
            A curated index &middot; Updated quarterly &middot; Written by
            Sreekanth Payyavula
          </p>
          <p className={styles.headerLede}>
            Eight projects, organized loosely by ambition and less loosely by
            how far they are from their first shipped release. The leading
            entries are independent products &mdash; some shipping today, one
            in pre-launch &mdash; followed by a second tier of products that
            are either scaling or recalibrating. The final pair are open-source
            research efforts kept public on purpose, so the craft can be
            inspected rather than pitched.
          </p>
        </header>

        {projects.length === 0 && (
          <p className={styles.state}>
            &ldquo;No projects filed yet. Add an MDX file to
            content/projects/ to see it here.&rdquo;
          </p>
        )}

        {featured && (
          <article className={styles.featured}>
            <p className={styles.featuredKicker}>
              Featured &middot; {featured.tags[0] ?? "Project"}
            </p>
            <h2 className={styles.featuredHead}>{featured.title}</h2>
            <p className={`${styles.featuredLede} dropcap`}>
              {featured.summary}
            </p>
            {featured.details && (
              <p className={styles.featuredDetails}>{featured.details}</p>
            )}
            <div className={styles.featuredFoot}>
              {featured.tags.length > 0 && (
                <span>Filed under &middot; {featured.tags.join(" \u00b7 ")}</span>
              )}
              {featured.repoUrl && (
                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ink-link"
                >
                  Source &rarr;
                </a>
              )}
              {featured.liveUrl && (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ink-link"
                >
                  Live &rarr;
                </a>
              )}
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <>
            <div className={styles.sectionLabel}>
              <span>More Stories</span>
              <span>{String(rest.length).padStart(2, "0")} entries</span>
            </div>
            <ul className={styles.grid}>
              {rest.map((p) => (
                <ProjectItem key={p.slug} project={p} />
              ))}
            </ul>
          </>
        )}

        <Link href="/" className={`${styles.back} ink-link`}>
          &larr; Back to the front page
        </Link>
      </main>
    </div>
  );
}
