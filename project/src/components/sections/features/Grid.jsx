/**
 * Features Grid Component
 * Reusable grid layout for displaying feature items
 * Uses semantic Tailwind classes only
 */

export default function FeaturesGrid({ items = [], title, className = '' }) {
  if (!items || items.length === 0) return null;

  return (
    <section className={`py-16 ${className}`}>
      {title && (
        <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="font-heading text-lg text-foreground mb-2">
              {item?.title}
            </h3>
            <p className="font-body text-foreground-muted text-sm">
              {item?.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
