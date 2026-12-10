import Link from "next/link";
import { CertificateGrid } from "@/components/Certificates";
import { CvMenu } from "@/components/CvMenu";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ProjectGrid } from "@/components/Projects";
import { external, Section } from "@/components/Section";
import { roles } from "@/data/background";
import { certifications } from "@/data/certifications";
import { courses } from "@/data/learning";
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

export default function Home() {
  const education = roles.find((role) => role.id === "subu");
  const activeCourse = courses.find((course) => course.status === "current focus");
  const upcomingCourses = courses.filter((course) => course.status !== "completed");
  const completedCourses = courses.filter((course) => course.status === "completed");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main" className="wrap page-main">
        {/* Hero Bento */}
        <section className="hero-bento" aria-label="Introduction">
          <div className="tile hero-main">
            <div>
              <h1 className="hero-name rise">Talha Çağlar</h1>
              <p className="hero-lead rise">
                I&apos;m a final-year computer engineering student building AI tools in Python. My projects include a
                bank statement analyzer that validates model responses and a Gemini chat app that uses MCP to work with
                sample documents from the terminal.
              </p>
            </div>

            <div className="hero-btns rise">
              <a href="#projects" className="btn btn-dark">
                See the projects
              </a>
              <CvMenu variant="button" />
            </div>
          </div>

          <div className="hero-side">
            <aside className="tile-dark profile-tile" aria-label="Status and location">
              <ul className="profile-facts">
                <li>
                  <span className="mono">Location</span>
                  <strong>Bursa, Türkiye</strong>
                </li>
                {education && (
                  <>
                    <li>
                      <span className="mono">Degree</span>
                      <strong>{education.role}</strong>
                    </li>
                    <li>
                      <span className="mono">Timeline</span>
                      <strong>{education.date}</strong>
                    </li>
                  </>
                )}
              </ul>
              <p className="profile-avail">Open to AI engineering internships and junior roles.</p>
            </aside>

            {activeCourse && (
              <aside className="tile focus-tile tile-link-hover" aria-label="Current learning focus">
                <div className="focus-head">
                  <span className="badge is-accent">{activeCourse.status}</span>
                  <span className="mono">{activeCourse.provider}</span>
                </div>
                <h2 className="focus-title">
                  {activeCourse.href ? (
                    <a href={activeCourse.href} {...external}>
                      {activeCourse.title}
                    </a>
                  ) : (
                    activeCourse.title
                  )}
                </h2>
                {activeCourse.summary && <p className="focus-desc">{activeCourse.summary}</p>}
              </aside>
            )}
          </div>
        </section>

        {/* Projects Bento */}
        <Section
          id="projects"
          title="Projects"
          meta={
            <Link href="/projects/" className="accent-link">
              See all {projectCount} projects
              <span aria-hidden="true">→</span>
            </Link>
          }
        >
          <ProjectGrid
            projects={featuredProjects}
            footer={
              <div className="tile archive-bar span-12">
                <span className="mono">
                  Showing {featuredProjects.length} featured projects · {otherProjects.length} more in the full archive
                </span>
                <Link href="/projects/" className="accent-link">
                  See all {projectCount} projects
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            }
          />
        </Section>

        {/* Experience Track */}
        <Section id="experience" title="Experience" meta={<span className="mono">Internships &amp; Education</span>}>
          <ol className="career-track">
            {roles.map((role) => (
              <li key={role.id} className="tile career-card">
                <div className="career-date-bar">
                  <span
                    className={role.summary ? "career-tick" : "career-tick is-edu"}
                    aria-hidden="true"
                  />
                  <span className="mono">{role.date}</span>
                </div>
                <h3 className="career-company">{role.company}</h3>
                <p className="career-role">{role.role}</p>
                {role.summary && <p className="career-summary">{role.summary}</p>}
              </li>
            ))}
          </ol>
        </Section>

        {/* Learning Bento */}
        <Section id="learning" title="Learning" meta={<span className="mono">Active, planned &amp; completed</span>}>
          <div className="learning-grid">
            <div className="learning-left">
              {upcomingCourses.map((course) => (
                <article
                  key={course.id}
                  className={`tile tile-link-hover ${course.status === "current focus" ? "border-accent/40" : ""}`}
                >
                  <div className="p-head">
                    <span className={course.status === "current focus" ? "badge is-accent" : "badge"}>
                      {course.status}
                    </span>
                    <span className="mono">{course.provider}</span>
                  </div>
                  <h3 className="p-title mt-2.5">
                    {course.href ? (
                      <a href={course.href} {...external}>
                        {course.title}
                      </a>
                    ) : (
                      course.title
                    )}
                  </h3>
                  {course.summary && <p className="p-desc mt-1.5">{course.summary}</p>}
                </article>
              ))}
            </div>

            {completedCourses.length > 0 && (
              <div className="tile learning-right">
                <div className="p-head">
                  <h3 className="p-title">Completed courses</h3>
                  {completedCourses[0]?.provider && <span className="mono">{completedCourses[0].provider}</span>}
                </div>
                <ul className="done-list">
                  {completedCourses.map((course) => (
                    <li key={course.id}>
                      <h4 className="done-name">
                        {course.href ? (
                          <a href={course.href} {...external}>
                            {course.title}
                          </a>
                        ) : (
                          course.title
                        )}
                      </h4>
                      <span className="mono">
                        {course.status}
                        {course.date && ` · ${course.date}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>

        {/* Certificates Wall */}
        <Section
          id="certificates"
          title="Certificates"
          meta={<span className="mono">{certifications.length} certificates</span>}
        >
          <CertificateGrid certifications={certifications} />
        </Section>

        {/* Contact Dark Anchor */}
        <section id="contact" className="tile-dark contact-bento" aria-labelledby="contact-heading">
          <div>
            <h2 id="contact-heading" className="contact-title">
              Contact
            </h2>
            <a href={`mailto:${EMAIL}`} className="contact-email">
              {EMAIL}
            </a>
          </div>
          <div>
            <p className="m-0 text-[0.9375rem] text-body-inv">
              Based in Bursa, Türkiye. I expect to graduate in June 2027, and I&apos;m open to AI engineering
              internships and junior roles.
            </p>
            <div className="contact-pills">
              <a href={cv.en} download className="contact-pill">
                CV in English
              </a>
              <a href={cv.tr} download hrefLang="tr" className="contact-pill">
                CV in Turkish
              </a>
              {socials.map((social) => (
                <a key={social.label} href={social.href} {...external} className="contact-pill">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
