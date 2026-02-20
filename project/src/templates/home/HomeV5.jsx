import React, { useState, useEffect, useRef } from 'react';
import HeroWave from '@/components/ui/dynamic-wave-canvas-background';
import { ShineBorder } from '@/components/ui/shine-border';
import { TypingAnimation } from '@/components/ui/typing-animation';

export default function HomeV5({ content, meta }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePositions, setMousePositions] = useState({});
  const heroRef = useRef(null);

  // Use individual refs for each scroll-reveal element
  const aboutSectionRef = useRef(null);
  const servicesSectionRef = useRef(null);
  const servicesGridRef = useRef(null);
  const featuresSectionRef = useRef(null);
  const featuresGridRef = useRef(null);
  const testimonialsSectionRef = useRef(null);
  const testimonialsGridRef = useRef(null);
  const ctaSectionRef = useRef(null);
  const ctaCardRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollTop / docHeight;
      setScrollProgress(progress);

      // Parallax effect for hero
      if (heroRef.current) {
        const heroProgress = Math.min(scrollTop / (window.innerHeight * 0.5), 1);
        heroRef.current.style.opacity = 1 - heroProgress * 0.5;
        heroRef.current.style.transform = `scale(${1 - heroProgress * 0.05}) translateY(${heroProgress * 100}px)`;
      }
    };

    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.spotlight-wrapper');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
      });
    };

    // Intersection Observer for scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-reveal--visible');
            entry.target.classList.add('stagger-children--visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px' }
    );

    // Observe all scroll-reveal elements
    const elementsToObserve = [
      aboutSectionRef.current,
      servicesSectionRef.current,
      servicesGridRef.current,
      featuresSectionRef.current,
      featuresGridRef.current,
      testimonialsSectionRef.current,
      testimonialsGridRef.current,
      ctaSectionRef.current,
      ctaCardRef.current,
    ].filter(Boolean);

    elementsToObserve.forEach(el => {
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Dynamic Wave Canvas Background */}
      <div className="fixed inset-0 w-full h-full overflow-hidden" style={{ zIndex: -1 }}>
        <HeroWave />
      </div>

      {/* Ambient Background Blobs */}
      <div className="ambient-blobs">
        <div className="ambient-blob ambient-blob--primary" />
        <div className="ambient-blob ambient-blob--secondary" />
        <div className="ambient-blob ambient-blob--tertiary" />
        <div className="ambient-blob ambient-blob--bottom" />
      </div>

      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Grid Overlay */}
      <div className="grid-overlay" />

      {/* Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-[#5E6AD2] to-transparent z-50 transition-all duration-150"
        style={{ width: `${scrollProgress * 100}%`, opacity: scrollProgress * 0.5 }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-4 py-4 md:px-6">
        <div className="container flex items-center justify-between">
          <a href="/" className="text-xl font-semibold text-foreground no-underline">
            {content?.companyName || meta?.client || 'Brand'}
          </a>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-8">
            <a href="/" className="nav-link text-sm font-medium">Home</a>
            <a href="/about" className="nav-link text-sm font-medium">About</a>
            <a href="/contact" className="nav-link text-sm font-medium">Contact</a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {meta?.social?.facebook && (
              <a href={`https://${meta.social.facebook}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            )}
            {meta?.social?.instagram && (
              <a href={`https://${meta.social.instagram}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            )}
            {meta?.social?.twitter && (
              <a href={`https://${meta.social.twitter}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            )}
            {meta?.social?.linkedin && (
              <a href={`https://${meta.social.linkedin}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            )}
            <a href={content?.hero?.cta?.link || '#contact'} className="btn btn-primary btn-shine">
              {content?.hero?.cta?.text || 'Contact Us Now'}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative py-section min-h-screen flex items-center"
        style={{ zIndex: 3 }}
      >
        <div className="container text-center">
          <div className="fade-in fade-in-delay-1">
            <TypingAnimation
              text={content?.hero?.headline || content?.hero?.heading || 'Fast, Reliable Plumbing Services in Nairobi'}
              duration={80}
              className="text-display gradient-text mb-6"
            />
          </div>

          <p className="text-body-large text-muted max-w-2xl mx-auto mb-8 fade-in fade-in-delay-2">
            {content?.hero?.subheadline || content?.hero?.subheading || '24/7 emergency repairs, professional installations, and preventative maintenance. Your trusted local plumbers since 2005.'}
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap fade-in fade-in-delay-3">
            <ShineBorder
              borderRadius={12}
              borderWidth={2}
              duration={10}
              color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
              className="min-w-[200px]"
            >
              <a href={content?.hero?.cta?.link || 'tel:+254700123456'} className="btn btn-primary hover-lift">
                {content?.hero?.cta?.text || 'Call Emergency Line'}
              </a>
            </ShineBorder>
          </div>

          <div className="flex items-center justify-center gap-8 mt-12 text-subtle text-sm fade-in fade-in-delay-4">
            {content?.stats?.items?.map((stat, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-accent font-semibold">{stat.value}</span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Images */}
      <section className="py-section relative" style={{ zIndex: 3 }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <img
                src={content?.hero?.image || '/images/plumbing-hero.jpg'}
                alt={content?.hero?.altText || 'Professional plumber at work'}
                className="w-full h-auto rounded-lg shadow-lg"
                style={{ minHeight: '300px', objectFit: 'cover' }}
              />
            </div>
            <div>
              <img
                src={content?.hero?.image || '/images/plumbing-hero.jpg'}
                alt={content?.hero?.altText || 'Professional plumbing services'}
                className="w-full h-auto rounded-lg shadow-lg"
                style={{ minHeight: '300px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="features" className="py-section relative" style={{ zIndex: 3 }}>
        <div className="section-divider" />
        <div className="container">
          <div className="text-center mb-16 scroll-reveal" ref={servicesSectionRef}>
            <span className="badge mb-4">Services</span>
            <h2 className="text-h2 gradient-text mb-4">
              {content?.services?.title || 'Our Services'}
            </h2>
            <p className="text-body text-muted max-w-xl mx-auto">
              {content?.services?.subtitle || 'Complete solutions for your needs'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto stagger-children scroll-reveal" ref={servicesGridRef}>
            {content?.services?.items?.map((service, index) => (
              <ShineBorder
                key={index}
                borderRadius={16}
                borderWidth={2}
                duration={12}
                color={["#5E6AD2", "#A07CFE", "#FE8FB5"]}
                className="min-w-full"
              >
                <div className="glass-card spotlight-wrapper hover-lift flex flex-col p-6 bg-transparent">
                  <div className="icon-box mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <h3 className="text-h3 gradient-text mb-2">{service.title}</h3>
                  <p className="text-body text-muted">
                    {service.description}
                  </p>
                </div>
              </ShineBorder>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      {content?.features?.items && (
        <section id="why-choose-us" className="py-section relative" style={{ zIndex: 3 }}>
          <div className="section-divider" />
          <div className="container">
            <div className="text-center mb-16 scroll-reveal" ref={featuresSectionRef}>
              <span className="badge mb-4">Why Choose Us</span>
              <h2 className="text-h2 gradient-text mb-4">
                {content?.features?.title || 'Why Choose Us'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto stagger-children scroll-reveal" ref={featuresGridRef}>
              {content.features.items.map((feature, index) => (
                <ShineBorder
                  key={index}
                  borderRadius={16}
                  borderWidth={2}
                  duration={12}
                  color={["#A07CFE", "#FFBE7B"]}
                  className="min-w-full"
                >
                  <div className="glass-card hover-lift p-6 bg-transparent">
                    <h3 className="text-h3 text-foreground mb-2">{feature.title}</h3>
                    <p className="text-body text-muted">
                      {feature.description}
                    </p>
                  </div>
                </ShineBorder>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Us Section */}
      {content?.story?.paragraphs && (
        <section id="about" className="py-section relative" style={{ zIndex: 3 }}>
          <div className="section-divider" />
          <div className="container" ref={aboutSectionRef}>
            <div className="text-center mb-16 scroll-reveal">
              <span className="badge mb-4">About Us</span>
              <h2 className="text-h2 gradient-text mb-4">
                {content?.story?.title || 'Our Story'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto mb-16">
              <div className="space-y-6">
                {content?.story?.paragraphs?.map((paragraph, index) => (
                  <p key={index} className="text-body text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div>
                <img
                  src="/images/plumbing-team.jpg"
                  alt="Our professional plumbing team"
                  className="w-full h-auto rounded-lg shadow-lg"
                  style={{ minHeight: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>

            {/* Timeline */}
            {content?.story?.timeline && (
              <div className="max-w-4xl mx-auto mb-16">
                <h3 className="text-h3 text-foreground mb-8 text-center">Our Journey</h3>
                <div className="space-y-6">
                  {content.story.timeline.map((milestone, index) => (
                    <div key={index} className="glass-card p-6 hover-lift">
                      <div className="flex items-start gap-4">
                        <div className="text-3xl font-bold text-accent">{milestone.year}</div>
                        <div>
                          <p className="text-body text-foreground">{milestone.event}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Team */}
            {content?.team?.members && (
              <div className="max-w-5xl mx-auto">
                <h3 className="text-h3 text-foreground mb-8 text-center">Meet Our Team</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {content.team.members.map((member, index) => (
                    <div key={index} className="glass-card p-6 hover-lift text-center">
                      <img
                        src={member.photo || '/images/plumbing-team.jpg'}
                        alt={member.name}
                        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                      />
                      <h4 className="text-h4 text-foreground mb-2">{member.name}</h4>
                      <p className="text-sm text-accent mb-2">{member.role}</p>
                      <p className="text-sm text-muted">{member.bio}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {content?.testimonials?.items && (
        <section id="testimonials" className="py-section relative" style={{ zIndex: 3 }}>
          <div className="section-divider" />
          <div className="container">
            <div className="text-center mb-16 scroll-reveal" ref={testimonialsSectionRef}>
              <span className="badge mb-4">Testimonials</span>
              <h2 className="text-h2 gradient-text mb-4">
                {content?.testimonials?.title || 'What Our Clients Say'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto stagger-children scroll-reveal" ref={testimonialsGridRef}>
              {content.testimonials.items.map((testimonial, index) => (
                <ShineBorder
                  key={index}
                  borderRadius={16}
                  borderWidth={2}
                  duration={12}
                  color={["#FE8FB5", "#FFBE7B"]}
                  className="min-w-full"
                >
                  <div className="glass-card hover-lift p-6 bg-transparent">
                    <p className="text-body text-muted mb-6">
                      "{testimonial.text}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-elevated flex items-center justify-center">
                        <span className="text-foreground font-semibold">{testimonial.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-foreground font-medium text-sm">{testimonial.name}</p>
                        <p className="text-muted text-xs">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </ShineBorder>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      {content?.cta?.headline && (
        <section className="py-section relative" style={{ zIndex: 3 }}>
          <div className="section-divider" />
          <div className="container">
          <div className="glass-card text-center max-w-3xl mx-auto scroll-reveal p-8" ref={ctaCardRef}>
            <h2 className="text-h2 gradient-text mb-4">
              {content.cta.headline}
            </h2>
            <p className="text-body-large text-muted mb-8">
              {content.cta.text}
            </p>
            {content.cta.offer && (
              <p className="text-accent font-medium mb-4">{content.cta.offer}</p>
            )}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              {content.cta.phone && (
                <ShineBorder
                  borderRadius={12}
                  borderWidth={2}
                  duration={10}
                  color={["#5E6AD2", "#A07CFE", "#FE8FB5"]}
                  className="min-w-[150px]"
                >
                  <a href={`tel:${content.cta.phone}`} className="btn btn-primary hover-lift">
                    Call Now
                  </a>
                </ShineBorder>
              )}
            </div>
          </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-section border-t" style={{ zIndex: 3, backgroundColor: 'var(--background-deep)' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="text-h3 text-foreground mb-4">{content?.companyName || meta?.client || 'Brand'}</h3>
              <p className="text-body text-muted">
                {content?.companyName || meta?.client || 'Brand'} - Trusted services for your needs.
              </p>
            </div>
            <div>
              <h4 className="text-label text-muted mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="/" className="text-body text-muted hover:text-foreground no-underline">Home</a></li>
                <li><a href="/about" className="text-body text-muted hover:text-foreground no-underline">About</a></li>
                <li><a href="/contact" className="text-body text-muted hover:text-foreground no-underline">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-label text-muted mb-4">Contact Us</h4>
              <ul className="space-y-2">
                <li>
                  <a href={`tel:${content?.contact?.phone || ''}`} className="text-body text-muted hover:text-foreground no-underline flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    {content?.contact?.phone || 'Call Us'}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${content?.contact?.email || ''}`} className="text-body text-muted hover:text-foreground no-underline flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    {content?.contact?.email || 'Email Us'}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body text-muted">
              © {content?.footer?.year || '2024'} {content?.companyName || meta?.client || 'Brand'}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {meta?.social?.facebook && (
                <a href={`https://${meta.social.facebook}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              )}
              {meta?.social?.instagram && (
                <a href={`https://${meta.social.instagram}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              )}
              {meta?.social?.twitter && (
                <a href={`https://${meta.social.twitter}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              )}
              {meta?.social?.linkedin && (
                <a href={`https://${meta.social.linkedin}`} className="text-subtle hover:text-foreground" target="_blank" rel="noopener noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
