import { external } from "@/components/Section";
import { EMAIL, socials } from "@/data/site";

export function Footer() {
  const links = [...socials, { href: `mailto:${EMAIL}`, label: "Email" }];

  return (
    <footer className="wrap">
      <div className="site-footer">
        <p className="m-0">Talha Çağlar · Bursa, Türkiye</p>
        <nav aria-label="Elsewhere">
          <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-2 p-0">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} {...(link.href.startsWith("http") ? external : {})}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
