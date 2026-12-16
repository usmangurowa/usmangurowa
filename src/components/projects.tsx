import type { CaseStudy, LinkKind, Project, Skill } from "@/data/profile";
import { Icon } from "./icons";
import { SkillIcon } from "./skill-icon";

const LINK_ICON: Record<LinkKind, (p: React.SVGProps<SVGSVGElement>) => JSX.Element> = {
  web: Icon.external,
  appstore: Icon.apple,
  playstore: Icon.play,
  github: Icon.github,
  video: Icon.video,
};

export function CaseStudies({ studies }: { studies: readonly CaseStudy[] }) {
  return (
    <ul className="works">
      {studies.map((study) => (
        <li key={study.id} className="work">
          <div className="work-head">
            <h3>{study.name}</h3>
            <span className="work-category">{study.category}</span>
            <span className="work-when">{study.when}</span>
          </div>
          <p>{study.blurb}</p>
          <p className="project-stack">
            <span className="ink">Stack:</span> {study.stack.join(", ")}
          </p>
          <dl className="project-story">
            {study.story.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <div className="ctas">
            {study.demoUrl ? (
              <a className="cta" href={study.demoUrl} target="_blank" rel="noopener noreferrer">
                <Icon.video className="i" aria-hidden="true" />
                <span>Watch 90s walkthrough</span>
              </a>
            ) : null}
            {study.links.map((link) => {
              const I = LINK_ICON[link.kind];
              return (
                <a key={link.href} className="cta" href={link.href} target="_blank" rel="noopener noreferrer">
                  <I className="i" aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProjectArchive({ projects }: { projects: readonly Project[] }) {
  return (
    <details className="archive">
      <summary>More shipped products ({projects.length})</summary>
      <ul className="ledger archive-list">
        {projects.map((project) => {
          const primaryLink = project.links[0];
          return (
            <li key={project.id} className="row job">
              <span className="row-name">
                <span>
                  {primaryLink ? (
                    <a className="ink" href={primaryLink.href} target="_blank" rel="noopener noreferrer">
                      {project.name}
                    </a>
                  ) : (
                    <span className="ink">{project.name}</span>
                  )}
                </span>
              </span>
              <span className="leader" aria-hidden="true" />
              <span className="row-figure">{project.when}</span>
              <span className="note">
                {project.blurb} <span className="archive-stack">({project.stack.join(", ")})</span>
              </span>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function Skills({
  groups,
}: {
  groups: readonly { group: string; items: readonly Skill[] }[];
}) {
  return (
    <dl className="skills">
      {groups.map((g) => (
        <div key={g.group} className="contents">
          <dt>{g.group}</dt>
          <dd>
            {g.items.map((s) => (
              <span key={s.name} className="skill">
                {s.icon ? <SkillIcon name={s.icon} /> : null}
                {s.name}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
