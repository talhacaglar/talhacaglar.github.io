import type { Metadata } from "next";
import { ProjectRows } from "@/components/Work";
import { featuredProjects, otherProjects, projectCount } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI projects, Linux desktop apps and developer tools by Talha Çağlar.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <main className="wrap" id="main">
      <div className="all-head">
        <h1>All {projectCount} projects</h1>
        <p>AI projects, Linux desktop apps and developer tools. Each one opens its own page, with GitHub and AUR links where they exist.</p>
      </div>

      <section>
        <div className="head">
          <span className="n mono">1</span>
          <h2>Featured</h2>
          <span className="meta mono">{featuredProjects.length}</span>
        </div>
        <ProjectRows projects={featuredProjects} full />
      </section>

      <section>
        <div className="head">
          <span className="n mono">2</span>
          <h2>More</h2>
          <span className="meta mono">{otherProjects.length}</span>
        </div>
        <ProjectRows projects={otherProjects} full />
      </section>
    </main>
  );
}
