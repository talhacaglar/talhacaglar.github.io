import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { Emblem } from "@/components/Emblem";
import { external } from "@/components/links";
import { GithubIcon } from "@/components/ui/icons";
import { Logo } from "@/components/Work";
import { hasEmblem } from "@/data/logos";
import { allProjects, projectHref } from "@/data/projects";

/** Static export: only the pages listed below exist. */
export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((project) => ({ id: project.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = allProjects.find((item) => item.id === id);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: projectHref(project) },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = allProjects.findIndex((item) => item.id === id);
  if (index === -1) notFound();

  const project = allProjects[index];
  const previous = allProjects[(index - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(index + 1) % allProjects.length];
  const repo = project.url?.replace("https://github.com/", "");
  const kind = project.aur
    ? "Open source · on the AUR"
    : project.url
      ? "Open source"
      : (project.status ?? "Private");

  return (
    <main className="wrap" id="main">
      <Link className="back mono" href="/#work">
        ← all work
      </Link>

      {hasEmblem(project.id) && (
        <div className="hero">
          <Emblem id={project.id} />
        </div>
      )}

      <div className="p-top">
        <div>
          <div className="p-title">
            <Logo project={project} />
            <div>
              <h1>{project.name}</h1>
              <p className="kind mono">{kind}</p>
            </div>
          </div>
          <p className="desc">{project.description}</p>
          {project.url ? (
            <div className="actions">
              <a className="btn primary" href={project.url} {...external}>
                <GithubIcon />
                View on GitHub
              </a>
              {project.aur && (
                <CopyButton className="btn code" text={`yay -S ${project.aur}`} title="Copy install command">
                  <span className="dollar">$</span>yay -S {project.aur}
                </CopyButton>
              )}
            </div>
          ) : (
            <p className="private">
              {project.status === "private repo"
                ? "The source is in a private repository."
                : "There is no public repository for this project."}
            </p>
          )}
        </div>

        <dl className="facts">
          <div>
            <dt className="mono">Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
          {repo && (
            <div>
              <dt className="mono">Repository</dt>
              <dd>
                <a href={project.url} {...external}>
                  {repo}
                </a>
              </dd>
            </div>
          )}
          {project.aur && (
            <div>
              <dt className="mono">AUR</dt>
              <dd>
                <a href={`https://aur.archlinux.org/packages/${project.aur}`} {...external}>
                  {project.aur}
                </a>
              </dd>
            </div>
          )}
          {!project.url && (
            <div>
              <dt className="mono">Status</dt>
              <dd>{project.status ?? "private"}</dd>
            </div>
          )}
        </dl>
      </div>

      {project.image && (
        <figure>
          <div className="shot">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={1600}
              height={900}
              sizes="(min-width: 1000px) 952px, 94vw"
              priority={!hasEmblem(project.id)}
            />
            {project.visual && <span className="vis mono">{project.visual}</span>}
          </div>
          <figcaption className="mono">
            {project.visual === "concept"
              ? "Concept prototype of the finished app. The repository is private, so this is not a screenshot of shipped software."
              : project.visual === "illustration"
                ? "Illustration based on the project's README, not a screenshot."
                : project.image.alt}
          </figcaption>
        </figure>
      )}

      <nav className="pager" aria-label="More projects">
        <Link href={projectHref(previous)}>
          <Logo project={previous} />
          <span>
            <small className="mono">← previous</small>
            <b>{previous.name}</b>
          </span>
        </Link>
        <Link className="next" href={projectHref(next)}>
          <Logo project={next} />
          <span>
            <small className="mono">next →</small>
            <b>{next.name}</b>
          </span>
        </Link>
      </nav>
    </main>
  );
}
