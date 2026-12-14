import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { external } from "@/components/links";
import { linkIcons } from "@/components/ui/icons";
import { ProjectCard, ProjectRows } from "@/components/Work";
import { roles } from "@/data/background";
import { certifications } from "@/data/certifications";
import { featuredProjects, otherProjects, projectCount } from "@/data/projects";
import { cv, EMAIL, socials } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Talha Çağlar",
  url: "https://talhacaglar.github.io/",
  email: `mailto:${EMAIL}`,
  jobTitle: "Computer Engineering Student",
  homeLocation: { "@type": "Place", name: "Bursa, Türkiye" },
  sameAs: socials.map((social) => social.href),
  knowsAbout: [
    "AI Engineering",
    "LLM Applications",
    "Model Context Protocol",
    "Structured Outputs",
    "Prompt Engineering",
    "Python",
    "FastAPI",
    "Pydantic",
    "Open Source",
  ],
  owns: [...featuredProjects, ...otherProjects]
    .filter((project) => project.url)
    .map((project) => ({
      "@type": "SoftwareSourceCode",
      name: project.name,
      description: project.description,
      codeRepository: project.url,
    })),
};

/** The three strongest projects get animated cards; the rest of the featured list is one line each. */
const TOP = 3;

function Head({ n, title, meta }: { n: number; title: string; meta?: React.ReactNode }) {
  return (
    <div className="head">
      <span className="n mono">{n}</span>
      <h2>{title}</h2>
      {meta && <span className="meta mono">{meta}</span>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="wrap" id="main">
        <div className="intro">
          <h1>Talha Çağlar</h1>
          <p className="lead">
            I build AI applications with Python and FastAPI. My projects use language models to explain bank statements, look up words and select video clips. I’m a final-year computer engineering student at Sakarya University of Applied Sciences.
          </p>
          <p className="status">Seeking a 16-week, full-time AI engineering internship starting in February 2027.</p>
          <div className="inline-links">
            <a href={cv.en} {...external}>
              CV · English
            </a>
            <a href={cv.tr} {...external}>
              CV · Türkçe
            </a>
          </div>
        </div>

        <section id="work">
          <Head n={1} title="Work" meta={<Link href="/projects/">all {projectCount} projects →</Link>} />
          <div className="cards">
            {featuredProjects.slice(0, TOP).map((project, i) => (
              <ProjectCard key={project.id} project={project} offset={i * 0.37} />
            ))}
          </div>
          <ProjectRows projects={featuredProjects.slice(TOP)} />
          <div className="more-row">
            <Link href="/projects/">See all {projectCount} projects</Link>
          </div>
        </section>

        <section id="path">
          <Head n={2} title="Path" />
          <ul className="path">
            {roles.map((role) => (
              <li key={role.id}>
                <span className="d mono">{role.date}</span>
                <div>
                  <b>{role.company}</b>
                  <p>{role.role}</p>
                  {role.id === "isbir" && <p>{role.summary}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="certificates">
          <Head n={3} title="Certificates" />
          <ul className="certs">
            {certifications.map((cert) => {
              const href = cert.url ?? cert.files?.[0]?.href;
              return (
                <li key={cert.id}>
                  {href ? (
                    <a href={href} {...external}>
                      {cert.name}
                    </a>
                  ) : (
                    <span>{cert.name}</span>
                  )}
                  <span className="d mono">{cert.date}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="contact">
          <Head n={4} title="Contact" />
          <div className="mail">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <CopyButton className="chip" text={EMAIL}>
              copy
            </CopyButton>
          </div>
          <div className="socials">
            {socials.map((social) => {
              const Icon = linkIcons[social.label as keyof typeof linkIcons];
              return (
                <a key={social.label} href={social.href} {...external}>
                  <Icon />
                  {social.label}
                </a>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}
