import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShortPlayer } from "@/components/ShortPlayer";
import { CopyButton } from "@/components/CopyButton";
import { Emblem } from "@/components/Emblem";
import { external } from "@/components/links";
import { GithubIcon } from "@/components/ui/icons";
import { hasEmblem } from "@/data/emblems";
import cases from "@/data/cases.json";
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
  const study = Object.hasOwn(cases, id) ? cases[id as keyof typeof cases] : null;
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

      {!study && hasEmblem(project.id) && (
        <div className="hero">
          <Emblem id={project.id} />
        </div>
      )}

      <div className="p-top">
        <div>
          <div className="p-title">
            <h1>{project.name}</h1>
            <p className="kind mono">{kind}</p>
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
          ) : project.showcase ? (
            <div className="actions">
              <a className="btn primary" href={project.showcase} {...external}>
                <GithubIcon />
                Technical overview on GitHub
              </a>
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

      {study && (
        <section className="case" aria-label="Engineering notes">
          <ol className="steps">{study.steps.map(step => <li key={step}>{step}</li>)}</ol>
          <div className="evidence">
            <div>
              <h2>Problem</h2><p>{study.problem}</p>
              <h2>My contribution</h2><p>{study.work}</p>
              <h2>Design decision</h2><p>{study.trade}</p>
              <h2>{"youtube" in study ? "Published example" : "What I checked"}</h2><p>{study.result}</p>
              {"link" in study ? <a className="proof" href={study.link} {...external}>{study.evidence} ↗</a> : <span className="proof">{study.evidence}</span>}
            </div>
            {"youtube" in study && (
              <ShortPlayer videoId={study.youtube} label={study.note} />
            )}
            {"clip" in study && <figure>
              <video aria-label={study.title + " silent demo"} playsInline controls preload="none"
                poster={project.image?.src} src={`/projects/${study.clip}`} />
              <figcaption>{study.note}</figcaption>
            </figure>}
          </div>
        </section>
      )}
      {project.image && !(study && "clip" in study) && (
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
          <span>
            <small className="mono">← previous</small>
            <b>{previous.name}</b>
          </span>
        </Link>
        <Link className="next" href={projectHref(next)}>
          <span>
            <small className="mono">next →</small>
            <b>{next.name}</b>
          </span>
        </Link>
      </nav>
    </main>
  );
}
