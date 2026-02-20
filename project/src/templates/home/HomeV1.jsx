/**
 * HomeV1 Template
 * Standard landing page template with monolithic structure
 *
 * Sections:
 * - Hero: Main value proposition with headline, subheadline, CTA, and image
 * - Services: Service offerings using UI.Services.List component
 * - Features: Key benefits/features using UI.Features.Grid component
 * - Testimonials: Customer testimonials in card grid layout
 * - Contact: Contact information with phone and email
 *
 * Layout: Set1 (minimal navigation)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, services, features, testimonials, contact)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { UI } from '../../components/registry';
import Set1 from '../../layouts/Set1';

export default function HomeV1({ content, meta }) {
  const { hero, services, features, testimonials, contact } = content || {};

  return (
    <Set1 meta={meta} content={content}>
      {/* HERO SECTION */}
      <section id="hero" className="bg-background py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                {hero?.headline}
              </h1>
              <p className="font-body text-lg text-foreground-muted mb-8">
                {hero?.subheadline}
              </p>
              <a
                href={hero?.cta?.link || '#contact'}
                className="inline-flex items-center bg-primary text-primary-foreground px-6 py-3 rounded-lg font-body font-medium hover:bg-primary-hover transition-colors duration-normal"
              >
                {hero?.cta?.text}
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
            <div className="hidden lg:block">
              <img src={hero?.image} alt={hero?.altText || `${meta?.client} - ${hero?.headline}`} className="w-full h-auto rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services">
        <UI.Services.List
          title={services?.title}
          subtitle={services?.subtitle}
          items={services?.items}
          className="bg-background-secondary"
        />
      </section>

      {/* FEATURES SECTION */}
      <section id="features">
        <UI.Features.Grid
          title={features?.title}
          items={features?.items}
        />
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {testimonials?.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials?.items?.map((item, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-heading font-semibold">
                    {item?.name?.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p className="font-heading text-foreground font-medium">
                      {item?.name}
                    </p>
                    <p className="font-body text-foreground-muted text-sm">
                      {item?.location}
                    </p>
                  </div>
                </div>
                <p className="font-body text-foreground-muted">
                  "{item?.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
              {contact?.title}
            </h2>
            <p className="font-body text-foreground-muted text-lg">
              {contact?.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <a
              href={`tel:${contact?.phone}`}
              className="flex items-center justify-center space-x-3 bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-body text-lg text-foreground">
                {contact?.phone}
              </span>
            </a>
            <a
              href={`mailto:${contact?.email}`}
              className="flex items-center justify-center space-x-3 bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-body text-lg text-foreground">
                {contact?.email}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT FORM - Render Form */}
      <UI.ContactForm content={content} />
    </Set1>
  );
}