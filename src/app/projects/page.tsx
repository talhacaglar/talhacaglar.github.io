import type { Metadata } from "next";
import { ProjectCard } from "@/components/Work";
import { featuredProjects, otherProjects, projectCount } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI projects, Linux desktop apps and developer tools by Talha Çağlar.",
  alternates: { canonical: "/projects/" },
};

/** Every project as a card: featured ones with their drawing, the rest with their picture. */
export default function ProjectsPage() {
  const groups = [
    { title: "Featured", projects: featuredProjects },
    { title: "More", projects: otherProjects },
  ];

  return (
    <main className="wrap" id="main">
      <div className="all-head">
        <h1>All {projectCount} projects</h1>
        <p>AI projects, Linux desktop apps and developer tools. Each one opens its own page, with GitHub and AUR links where they exist.</p>
      </div>

      {groups.map((group, g) => (
        <section key={group.title}>
          <div className="head">
            <span className="n mono">{g + 1}</span>
            <h2>{group.title}</h2>
            <span className="meta mono">{group.projects.length}</span>
          </div>
          <div className="cards">
            {group.projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} offset={i * 0.37} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
