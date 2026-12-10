import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { VisualBadge } from "@/components/Projects";
import { external } from "@/components/Section";
import { GithubIcon } from "@/components/ui/icons";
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
  const repo = project.url?.split("/").pop();

  return (
    <>
      <Nav current="projects" />
      <main id="main" className="wrap page-main">
        <Link href="/projects/" className="back-link">
          <span aria-hidden="true">←</span> All projects
        </Link>

        <section className="hero-bento" aria-labelledby="project-title">
          <div className="tile hero-main">
            <div>
              {project.status && <span className="badge">{project.status}</span>}
              <h1 id="project-title" className="hero-name rise mt-3">
                {project.name}
              </h1>
              <p className="hero-lead rise">{project.description}</p>
            </div>

            <div className="hero-btns rise">
              {project.url ? (
                <a href={project.url} {...external} className="btn btn-dark gap-2">
                  <GithubIcon className="h-4 w-4" />
                  View on GitHub
                </a>
              ) : (
                <p className="m-0 text-sm text-muted">The source is in a private repository.</p>
              )}
              {project.aur && (
                <a href={`https://aur.archlinux.org/packages/${project.aur}`} {...external} className="btn btn-light">
                  AUR package
                </a>
              )}
            </div>
          </div>

          <aside className="tile-dark profile-tile hero-side" aria-label="Project details">
            <ul className="profile-facts">
              <li>
                <span className="mono">Stack</span>
                <strong>{project.stack.join(", ")}</strong>
              </li>
              {repo && (
                <li>
                  <span className="mono">Repository</span>
                  <strong className="[overflow-wrap:anywhere]">{repo}</strong>
                </li>
              )}
              {project.aur && (
                <li>
                  <span className="mono">AUR</span>
                  <strong>{project.aur}</strong>
                </li>
              )}
            </ul>
          </aside>
        </section>

        {project.image && (
          <figure className="tile project-figure">
            <div className="p-media">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                width={1600}
                height={900}
                sizes="(min-width: 1280px) 1240px, 94vw"
                className="h-full w-full object-cover"
                priority
              />
              <VisualBadge project={project} />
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

        <nav className="project-pager" aria-label="More projects">
          <Link href={projectHref(previous)} className="tile tile-link-hover">
            <span className="mono">← Previous</span>
            <span className="p-title">{previous.name}</span>
          </Link>
          <Link href={projectHref(next)} className="tile tile-link-hover text-right">
            <span className="mono">Next →</span>
            <span className="p-title">{next.name}</span>
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
