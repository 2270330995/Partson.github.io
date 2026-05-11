export function SectionHeader({ title, description, id }) {
  return (
    <div className="mb-8 max-w-2xl" id={id}>
      <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-fg-muted leading-relaxed">{description}</p>
      ) : null}
    </div>
  );
}
