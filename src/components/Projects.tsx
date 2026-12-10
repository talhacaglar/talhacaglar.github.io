import Image from "next/image";
import Link from "next/link";
import { projectHref, type Project } from "@/data/projects";

type TileSpan = 7 | 6 | 5 | 4;
type TileVariant = "dark" | "light" | "horizontal";

interface TileLayout {
  span: TileSpan;
  variant: TileVariant;
}

const DEFAULT_LAYOUT: TileLayout = { span: 4, variant: "light" };

const projectLayouts: Record<string, TileLayout> = {
  "akilli-ekstre": { span: 7, variant: "dark" },
  "mcp-chat-gemini": { span: 5, variant: "light" },
  "short-video": { span: 5, variant: "light" },
  "burun-3d": { span: 7, variant: "dark" },
  lexis: { span: 4, variant: "light" },
  "omarchy-focus": { span: 4, variant: "light" },
  pritingo: { span: 4, variant: "light" },
  ceviribro: { span: 6, variant: "horizontal" },
  "stretch-buddies": { span: 6, variant: "horizontal" },
};

const spanClasses: Record<TileSpan, string> = {
  7: "span-7",
  6: "span-6",
  5: "span-5",
  4: "span-4",
};

const imageSizes: Record<TileSpan, string> = {
  7: "(min-width: 921px) 56vw, 94vw",
  6: "(min-width: 921px) 25vw, 94vw",
  5: "(min-width: 921px) 40vw, 94vw",
  4: "(min-width: 921px) 31vw, 94vw",
};

export const visualLabels = { concept: "Concept prototype", illustration: "Illustration" } as const;

/** Visible label for any image that is not a screenshot. */
export function VisualBadge({ project }: { project: Project }) {
  if (!project.visual) return null;
  return (
    <span className="concept-badge">
      <span className="concept-dot" aria-hidden="true" />
      {visualLabels[project.visual]}
    </span>
  );
}

function ProjectMedia({ project, span }: { project: Project; span: TileSpan }) {
  const content = project.image ? (
    <>
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={1200}
        height={675}
        sizes={imageSizes[span]}
        className="h-full w-full object-cover"
      />
      <VisualBadge project={project} />
    </>
  ) : null;

  if (!content) return null;

  return <div className="p-media">{content}</div>;
}

/** Where the code lives; the links themselves are on the project page. */
function ProjectMeta({ project }: { project: Project }) {
  const label = project.aur ? "aur" : project.url ? "github" : project.status;
  return label ? <span className="badge">{label}</span> : null;
}

function ProjectBody({ project, compactGap = false }: { project: Project; compactGap?: boolean }) {
  return (
    <div className={compactGap ? "p-card gap-[0.55rem]" : "flex flex-1 flex-col gap-[0.85rem]"}>
      <div className="p-head">
        <h3 className="p-title">
          <Link href={projectHref(project)}>{project.name}</Link>
        </h3>
        <ProjectMeta project={project} />
      </div>

      <p className="p-desc">{project.description}</p>

      <ul className="p-stack">
        {project.stack.map((tool) => (
          <li key={tool} className="whitespace-nowrap">
            {tool}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 12-column V4 modular bento grid with dual 7-col showcase tiles and safe fallback for new entries. */
export function ProjectGrid({
  projects,
  footer,
}: {
  projects: Project[];
  footer?: React.ReactNode;
}) {
  return (
    <div className="project-bento">
      {projects.map((project) => {
        const { span, variant } = projectLayouts[project.id] ?? DEFAULT_LAYOUT;
        const surface = variant === "dark" ? "tile-dark" : "tile";
        const layoutClass = variant === "horizontal" ? "p-card-horiz" : "p-card";

        return (
          <article key={project.id} className={`${surface} tile-link-hover ${layoutClass} ${spanClasses[span]}`}>
            <ProjectMedia project={project} span={span} />
            <ProjectBody project={project} compactGap={variant === "horizontal"} />
          </article>
        );
      })}
      {footer}
    </div>
  );
}

/** Hairline-divided V4 rows for the smaller projects on /projects/, each with a thumbnail. */
export function ProjectRows({ projects }: { projects: Project[] }) {
  return (
    <div className="tile">
      <ul className="project-rows">
        {projects.map((project) => (
          <li key={project.id} className="project-row">
            {project.image && (
              <div className="p-media project-row-thumb">
                <Image
                  src={project.image.src}
                  alt=""
                  width={480}
                  height={270}
                  sizes="12rem"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="p-title text-[1.03125rem]">
                  <Link href={projectHref(project)}>{project.name}</Link>
                </h3>
                <p className="mono m-0">{project.stack.join(" · ")}</p>
              </div>
              <p className="p-desc mt-1.5 max-w-[78ch]">{project.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
