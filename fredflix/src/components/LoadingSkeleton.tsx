export function HeroSkeleton() {
  return (
    <section
      className="hero hero-skeleton skeleton"
      aria-hidden="true"
    >
      <div className="hero-content">
        <div className="skeleton-line wide" />
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
      </div>
    </section>
  );
}

export function RowSkeleton({ title }: { title: string }) {
  return (
    <section
      className="media-row"
      aria-hidden="true"
    >
      <div className="row-header">
        <h2>{title}</h2>
      </div>
      <div className="row-track">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="media-card skeleton"
          />
        ))}
      </div>
    </section>
  );
}
