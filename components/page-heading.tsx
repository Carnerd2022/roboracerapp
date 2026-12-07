export function PageHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="mb-12">
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}
