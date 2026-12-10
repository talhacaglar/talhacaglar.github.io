/** V4 bento section wrapper: display heading + optional right-side metadata/action. */
export function Section({
  id,
  title,
  meta,
  children,
}: {
  id?: string;
  title: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id}>
      <div className="section-head">
        <h2 className="section-title">{title}</h2>
        {meta}
      </div>
      {children}
    </section>
  );
}

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
