import Link from "next/link";
import { CvMenu } from "@/components/CvMenu";
import { external } from "@/components/Section";
import { GithubIcon } from "@/components/ui/icons";

/*
 * Plain text links, no boxes or outlines. On phones only the items that fit
 * stay: Learning goes first, then Experience.
 */
export function Nav({ current }: { current?: "projects" }) {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Link href="/" className="topbar-name">
          Talha Çağlar
        </Link>

        <nav aria-label="Primary" className="topbar-nav">
          <Link href="/#learning" className="topbar-link hidden sm:inline-flex">
            Learning
          </Link>
          <Link
            href="/projects/"
            className="topbar-link"
            aria-current={current === "projects" ? "page" : undefined}
          >
            Projects
          </Link>
          <Link href="/#experience" className="topbar-link hidden min-[400px]:inline-flex">
            Experience
          </Link>
          <Link href="/#contact" className="topbar-link">
            Contact
          </Link>
          <CvMenu variant="nav" />
          <a href="https://github.com/talhacaglar" {...external} className="topbar-link hidden sm:inline-flex" aria-label="GitHub">
            <GithubIcon className="h-[17px] w-[17px]" />
          </a>
        </nav>
      </div>
    </header>
  );
}
