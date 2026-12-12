import Image from "next/image";
import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Emblem } from "@/components/Emblem";
import { GithubIcon } from "@/components/ui/icons";
import { hasEmblem, LOGOS } from "@/data/logos";
import { projectHref, stackTells, type Project } from "@/data/projects";

/** The project's line mark, or its initial for projects that have none. */
export function Logo({ project }: { project: Project }) {
  const svg = LOGOS[project.id];
  return svg ? (
    <span className="logo" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
  ) : (
    <span className="logo" aria-hidden="true">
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

/**
 * A project card: its animated drawing (or, for projects without one, its
 * picture), the mark on its edge, name, one line and the stack. The title link
 * covers the card.
 */
export function ProjectCard({ project, offset = 0 }: { project: Project; offset?: number }) {
  const drawn = hasEmblem(project.id);
  return (
    <article className="card">
      <div className={drawn ? "media" : "media pic"}>
        {drawn ? (
          <Emblem id={project.id} offset={offset} />
        ) : (
          project.image && (
            <Image
              src={project.image.src}
              alt=""
              width={800}
              height={450}
              sizes="(min-width: 900px) 310px, (min-width: 560px) 46vw, 94vw"
            />
          )
        )}
        {!drawn && project.visual && <span className="vis mono">{project.visual}</span>}
      </div>
      <div className={drawn ? "body" : "body bare"}>
        {drawn && <Logo project={project} />}
        <div className="card-title">
          <h3>
            <Link href={projectHref(project)}>{project.name}</Link>
          </h3>
          <Chip project={project} />
        </div>
        <p className="line">{project.short ?? project.description}</p>
        <p className="stack mono">{project.stack.join(" · ")}</p>
      </div>
    </article>
  );
}

/** One line per project: name, what it is, and the telling part of its stack. */
export function ProjectRows({ projects }: { projects: Project[] }) {
  return (
    <ul className="rows">
      {projects.map((project) => (
        <li key={project.id}>
          <Link className="row" href={projectHref(project)}>
            <span className="nm">{project.name}</span>
            <span className="sh">{project.short ?? project.description}</span>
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
