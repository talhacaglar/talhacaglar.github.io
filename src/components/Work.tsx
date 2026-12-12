import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Emblem } from "@/components/Emblem";
import { GithubIcon } from "@/components/ui/icons";
import { LOGOS } from "@/data/logos";
import { projectHref, stackTells, type Project } from "@/data/projects";

/** The project's line mark, or its initial for projects that have none. */
export function Logo({ project, small = false }: { project: Project; small?: boolean }) {
  const svg = LOGOS[project.id];
  const className = small ? "logo sm" : "logo";
  return svg ? (
    <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
  ) : (
    <span className={className} aria-hidden="true">
      <span className="initial">{project.name[0].toUpperCase()}</span>
    </span>
  );
}

/** Where the code is: the AUR install command, "open source", or the status. */
function Chip({ project }: { project: Project }) {
  if (project.aur)
    return (
      <CopyButton className="chip" text={`yay -S ${project.aur}`} title="Copy install command">
        <span className="dollar">$</span>yay -S {project.aur}
      </CopyButton>
    );
  if (project.url)
    return (
      <span className="chip">
        <GithubIcon />
        open source
      </span>
    );
  return <span className="chip">{project.status ?? "private"}</span>;
}

/** A featured card: the drawing, the mark on its edge, name, one line and the stack. The title link covers the card. */
export function ProjectCard({ project, offset }: { project: Project; offset: number }) {
  return (
    <article className="card">
      <div className="media">
        <Emblem id={project.id} offset={offset} />
      </div>
      <div className="body">
        <Logo project={project} />
        <div className="card-title">
          <h3>
            <Link href={projectHref(project)}>{project.name}</Link>
          </h3>
          <Chip project={project} />
        </div>
        <p>{project.short ?? project.description}</p>
        <p className="stack mono">{project.stack.join(" · ")}</p>
      </div>
    </article>
  );
}

/** One line per project: mark, name, what it is, and the telling part of its stack. */
export function ProjectRows({ projects, full = false }: { projects: Project[]; full?: boolean }) {
  return (
    <ul className="rows">
      {projects.map((project) => (
        <li key={project.id}>
          <Link className="row" href={projectHref(project)}>
            <Logo project={project} small />
            <span className="nm">{project.name}</span>
            <span className={full ? "sh wrap-text" : "sh"}>{full ? project.description : (project.short ?? project.description)}</span>
            <span className="st mono">{stackTells(project)}</span>
            <span className="go" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
