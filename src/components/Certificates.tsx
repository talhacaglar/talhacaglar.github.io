import Image from "next/image";
import { external } from "@/components/Section";
import type { Certification } from "@/data/certifications";

/** 5-column V4 rounded certificate card wall. */
export function CertificateGrid({ certifications }: { certifications: Certification[] }) {
  return (
    <ul className="cert-wall">
      {certifications.map((cert) => {
        const href = cert.url ?? cert.files?.[0]?.href;
        return (
          <li key={cert.id} className="tile tile-link-hover cert-card">
            <a href={href} {...external} tabIndex={-1} className="cert-img">
              <Image
                src={cert.image.src}
                alt={cert.image.alt}
                width={1000}
                height={700}
                sizes="(min-width: 1101px) 18vw, (min-width: 601px) 30vw, 46vw"
                className="h-full w-full object-cover"
              />
            </a>
            <h3 className="cert-name">
              <a href={href} {...external}>
                {cert.name}
              </a>
            </h3>
            <p className="cert-detail">{cert.detail}</p>
            <div className="cert-bottom">
              <span>{cert.date}</span>
              <span className="flex flex-wrap justify-end gap-x-1.5">
                {cert.url ? (
                  <a href={cert.url} {...external}>
                    verify
                  </a>
                ) : (
                  cert.files?.map((file, index) => (
                    <span key={file.href}>
                      {index > 0 && <span aria-hidden="true"> · </span>}
                      <a href={file.href} {...external}>
                        {file.label}
                      </a>
                    </span>
                  ))
                )}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
