/**
 * HomeV2 Template
 * Conversion-focused landing page template with monolithic structure
 *
 * Sections:
 * - Hero: Strong CTA emphasis with large headline, benefit-focused subheadline, two CTAs, trust indicators
 * - Social Proof: Customer testimonials and partner logos with star ratings
 * - Benefits: Detailed feature benefits with icons in grid layout
 * - Pricing: Comparison cards for 3 pricing tiers with highlighted recommendation
 * - Strong CTA: Single compelling call-to-action at bottom
 * - Contact: Minimal contact section with phone and email
 *
 * Layout: Set2 (conversion-focused)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, socialProof, benefits, pricing, cta, contact)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { UI } from '../../components/registry';
import Set2 from '../../layouts/Set2';

export default function HomeV2({ content, meta }) {
  const { hero, socialProof, benefits, pricing, cta, contact } = content || {};

  return (
    <Set2 meta={meta} content={content}>
      {/* HERO SECTION */}
      <section id="hero" className="pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-5xl md:text-6xl text-foreground leading-tight mb-6">
                {hero?.headline}
              </h1>
              <p className="font-body text-xl text-foreground-muted mb-8">
                {hero?.subheadline}
              </p>

              {/* Trust indicators */}
              {hero?.trust && (
                <div className="flex items-center space-x-6 mb-8">
                  {hero.trust.ratings && (
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-2 font-body text-foreground-muted text-sm">
                        {hero.trust.ratings}
                      </span>
                    </div>
                  )}
                  {hero.trust.customerCount && (
                    <div className="font-body text-foreground-muted text-sm">
                      {hero.trust.customerCount}
                    </div>
                  )}
                </div>
              )}

              {/* Two CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={hero?.ctaPrimary?.link || '#contact'}
                  className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-medium hover:bg-primary-hover transition-colors duration-normal"
                >
                  {hero?.ctaPrimary?.text}
                </a>
                <a
                  href={hero?.ctaSecondary?.link || '#features'}
                  className="inline-flex items-center justify-center bg-surface border border-border text-foreground px-8 py-4 rounded-lg font-body font-medium hover:border-border-focus transition-colors duration-normal"
                >
                  {hero?.ctaSecondary?.text}
                </a>
              </div>
            </div>

            <div className="hidden lg:block">
              <img src={hero?.image} alt={hero?.altText || `${meta?.client} - ${hero?.headline}`} className="w-full h-auto rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF SECTION */}
      <section id="socialProof" className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {socialProof?.title}
          </h2>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {socialProof?.testimonials?.map((testimonial, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
              >
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-500 mb-2">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="ml-3">
                    <p className="font-heading text-foreground font-medium">{testimonial.name}</p>
                  </div>
                </div>
                <p className="font-body text-foreground-muted">"{testimonial.text}"</p>
              </div>
            ))}
          </div>

          {/* Partner logos */}
          {socialProof?.logos && (
            <div className="flex flex-wrap justify-center items-center gap-8">
              {socialProof.logos.map((logo, index) => (
                <div key={index} className="font-body text-foreground-muted text-sm opacity-70">
                  {logo}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section id="benefits" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-4">
            {benefits?.title}
          </h2>
          {benefits?.subtitle && (
            <p className="font-body text-xl text-foreground-muted text-center mb-12">
              {benefits.subtitle}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits?.items?.map((benefit, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-8 hover:border-border-focus transition-colors duration-normal"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-foreground mb-2">{benefit.title}</h3>
                    <p className="font-body text-foreground-muted">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-4">
            {pricing?.title}
          </h2>
          {pricing?.subtitle && (
            <p className="font-body text-xl text-foreground-muted text-center mb-12">
              {pricing.subtitle}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing?.tiers?.map((tier, index) => (
              <div
                key={index}
                className={`bg-surface border rounded-lg p-8 ${
                  tier.highlighted
                    ? 'border-primary relative scale-105'
                    : 'border-border'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-primary-foreground text-sm px-4 py-1 rounded-full font-body font-medium">
                      Recommended
                    </span>
                  </div>
                )}

                <h3 className="font-heading text-2xl text-foreground mb-2">{tier.name}</h3>
                <div className="mb-6">
                  <span className="font-heading text-4xl text-foreground">{tier.price}</span>
                  {tier.period && (
                    <span className="font-body text-foreground-muted">/{tier.period}</span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features?.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start">
                      <svg className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="font-body text-foreground-muted">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.ctaLink || '#contact'}
                  className={`block text-center py-3 rounded-lg font-body font-medium transition-colors duration-normal ${
                    tier.highlighted
                      ? 'bg-primary text-primary-foreground hover:bg-primary-hover'
                      : 'bg-background border border-border text-foreground hover:border-border-focus'
                  }`}
                >
                  {tier.ctaText}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRONG CTA SECTION */}
      <section id="cta" className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl mb-6">
            {cta?.headline}
          </h2>
          <p className="font-body text-xl mb-8 opacity-90">
            {cta?.offer}
          </p>
          <a
            href={cta?.link || '#contact'}
            className="inline-flex items-center bg-primary-foreground text-primary px-8 py-4 rounded-lg font-body font-medium hover:opacity-90 transition-opacity duration-normal"
          >
            {cta?.text}
          </a>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <a
              href={`tel:${contact?.phone}`}
              className="flex items-center justify-center space-x-3 bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-body text-lg text-foreground">{contact?.phone}</span>
            </a>
            <a
              href={`mailto:${contact?.email}`}
              className="flex items-center justify-center space-x-3 bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-body text-lg text-foreground">{contact?.email}</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT FORM - Render Form */}
      <UI.ContactForm content={content} />
    </Set2>
  );
}
