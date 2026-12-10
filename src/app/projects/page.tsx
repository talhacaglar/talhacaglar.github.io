import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ProjectGrid, ProjectRows } from "@/components/Projects";
import { external, Section } from "@/components/Section";
import { featuredProjects, otherProjects, projectCount } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI projects, Linux desktop apps and open-source contributions by Talha Çağlar.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  const aurCount = [...featuredProjects, ...otherProjects].filter((project) => project.aur).length;

  return (
    <>
      <Nav current="projects" />
      <main id="main" className="wrap page-main">
        <section className="hero-bento" aria-label="Projects overview">
          <div className="tile hero-main">
            <div>
              <h1 className="hero-name rise">Projects</h1>
              <p className="hero-lead rise">
                AI projects, Linux desktop apps and developer tools. Each project has its own page, with GitHub
                and Arch User Repository links where available.
              </p>
            </div>

            <div className="hero-btns rise">
              <Link href="/" className="btn btn-light">
                <span aria-hidden="true">←</span>
                Back to home
              </Link>
            </div>
          </div>

          <aside className="tile-dark profile-tile hero-side" aria-label="Project archive summary">
            <ul className="profile-facts">
              <li>
                <span className="mono">Total</span>
                <strong>{projectCount} projects</strong>
              </li>
              <li>
                <span className="mono">Selected</span>
                <strong>{featuredProjects.length} featured</strong>
              </li>
              <li>
                <span className="mono">More</span>
                <strong>{otherProjects.length} more</strong>
              </li>
              <li>
                <span className="mono">Packages</span>
                <strong>{aurCount} on AUR</strong>
              </li>
            </ul>
            <p className="profile-avail">Images that are not screenshots are labelled as concept prototypes or illustrations.</p>
          </aside>
        </section>

        <Section title="Selected" meta={<span className="mono">{featuredProjects.length} featured</span>}>
          <ProjectGrid projects={featuredProjects} />
        </Section>

        <Section title="More" meta={<span className="mono">{otherProjects.length} more</span>}>
          <ProjectRows projects={otherProjects} />
        </Section>

        <Section title="Contributions" meta={<span className="mono">Open source</span>}>
          <article className="tile tile-link-hover">
            <div className="p-head">
              <h3 className="p-title">
                <a href="https://github.com/fornhere/orvant/pull/5" {...external}>
                  Orvant pull request #5
                </a>
              </h3>
              <div className="p-links">
                <a href="https://github.com/fornhere/orvant/pull/5" {...external}>
                  github
                </a>
              </div>
            </div>
            <p className="p-desc mt-2 max-w-[78ch]">
              Submitted a fix and regression test to keep cancelled tasks from triggering project-wide warnings.
            </p>
          </article>
        </Section>
      </main>
      <Footer />
    </>
  );
}
