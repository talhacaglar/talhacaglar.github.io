import { external } from "@/components/Section";
import { linkIcons } from "@/components/ui/icons";
import { EMAIL, socials } from "@/data/site";

export function Footer() {
  const links = [...socials, { href: `mailto:${EMAIL}`, label: "Email" }];

  return (
    <footer className="wrap">
      <div className="site-footer">
        <p className="m-0">Talha Çağlar · Bursa, Türkiye</p>
        <nav aria-label="Elsewhere">
          <ul className="-mr-2.5 m-0 flex list-none flex-wrap items-center gap-1 p-0">
            {links.map((link) => {
              const Icon = linkIcons[link.label as keyof typeof linkIcons];
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http") ? external : {})}
                    className="footer-icon"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <Icon className="h-[1.1rem] w-[1.1rem]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
