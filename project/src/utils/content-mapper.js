/**
 * Content Mapper Utility
 *
 * Transforms JSON content from project.json into component props with design hints.
 * Maps raw content data to template-friendly objects with applied design hints.
 * Provides placeholders for missing fields to enable graceful degradation.
 *
 * Exports:
 * - mapContent(content, sectionType) - Maps raw content for a section
 * - applyDesignHints(content, designHints) - Applies design hints to content
 * - getPlaceholder(sectionType, fieldType) - Returns placeholder content
 * - mapContentWithFallback(content, sectionType) - Maps with fallbacks
 * - classNameFromHints(designHints) - Converts design hints to Tailwind classes
 */

/**
 * Design hint to Tailwind className mappings
 */
const hintClassMappings = {
  size: {
    small: 'py-8',
    medium: 'py-12',
    large: 'py-20'
  },
  align: {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  },
  columns: {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-4',
    6: 'grid-cols-2 md:grid-cols-6'
  },
  animation: {
    'none': '',
    'fade-in': 'animate-fade-in',
    'slide-up': 'animate-slide-up'
  }
};

/**
 * Default/placeholder content for each section and field type
 */
const placeholderContent = {
  hero: {
    headline: 'Your Headline Here',
    subheadline: 'Your compelling subheadline that describes your value proposition',
    cta: { text: 'Learn More', link: '#contact' },
    image: '/images/placeholder-hero.jpg'
  },
  stats: {
    items: [
      { label: 'Metric 1', value: '100+' },
      { label: 'Metric 2', value: '50+' },
      { label: 'Metric 3', value: '25+' },
      { label: 'Metric 4', value: '10+' }
    ]
  },
  services: {
    title: 'Our Services',
    subtitle: 'Professional services tailored to your needs',
    items: [
      {
        title: 'Service One',
        description: 'Description of your first service offering',
        icon: 'check-circle'
      },
      {
        title: 'Service Two',
        description: 'Description of your second service offering',
        icon: 'check-circle'
      }
    ]
  },
  features: {
    title: 'Why Choose Us',
    items: [
      {
        title: 'Feature One',
        description: 'First key benefit or feature of your business'
      },
      {
        title: 'Feature Two',
        description: 'Second key benefit or feature of your business'
      }
    ]
  },
  testimonials: {
    title: 'What People Say',
    items: [
      {
        name: 'Jane Doe',
        location: 'Customer',
        text: 'Great service, highly recommended!'
      },
      {
        name: 'John Smith',
        location: 'Client',
        text: 'Exceeded all my expectations.'
      }
    ]
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Get in touch with our team',
    phone: '+1 234 567 8900',
    email: 'info@example.com',
    address: '123 Main St, City, Country',
    hours: 'Mon-Fri: 9AM-5PM'
  },
  socialProof: {
    title: 'Trusted by Many',
    testimonials: [
      {
        name: 'Alice Johnson',
        text: 'Absolutely amazing experience!',
        rating: 5
      }
    ],
    logos: ['Company A', 'Company B', 'Company C']
  },
  benefits: {
    title: 'Key Benefits',
    items: [
      {
        title: 'Benefit One',
        description: 'Description of first benefit'
      },
      {
        title: 'Benefit Two',
        description: 'Description of second benefit'
      }
    ]
  },
  pricing: {
    title: 'Pricing',
    tiers: [
      {
        name: 'Basic',
        price: '$99',
        period: 'month',
        highlighted: false,
        features: ['Feature 1', 'Feature 2'],
        ctaText: 'Get Started',
        ctaLink: '#contact'
      }
    ]
  },
  cta: {
    headline: 'Ready to Get Started?',
    offer: 'Limited time offer available now',
    text: 'Sign Up Today',
    link: '#contact'
  },
  story: {
    title: 'Our Story',
    paragraphs: [
      'Founded with a vision to make a difference.',
      'We have grown from humble beginnings to serve thousands.'
    ],
    timeline: [
      { year: '2010', event: 'Company founded' },
      { year: '2015', event: 'Expanded operations' }
    ]
  },
  values: {
    title: 'Our Values',
    items: [
      {
        title: 'Integrity',
        description: 'We believe in doing what\'s right'
      },
      {
        title: 'Quality',
        description: 'Excellence in everything we do'
      }
    ]
  },
  team: {
    title: 'Meet Our Team',
    members: [
      {
        name: 'John Doe',
        role: 'Founder & CEO',
        bio: 'Passionate leader with 20+ years experience',
        photo: '/images/team-placeholder.jpg'
      }
    ]
  },
  gallery: {
    title: 'Our Work',
    items: [
      '/images/gallery-1.jpg',
      '/images/gallery-2.jpg',
      '/images/gallery-3.jpg'
    ]
  },
  community: {
    title: 'Community',
    text: 'We are proud to support our local community',
    metrics: [
      { value: '1000+', label: 'Lives Impacted' },
      { value: '50+', label: 'Community Projects' }
    ]
  }
};

/**
 * Simple placeholders by field type
 */
const simplePlaceholders = {
  headline: 'Your Headline Here',
  text: 'Your text goes here',
  description: 'Description of this item',
  title: 'Section Title',
  subtitle: 'Section subtitle that provides context',
  image: '/images/placeholder.jpg',
  phone: '+1 234 567 8900',
  email: 'info@example.com',
  address: '123 Main St, City, Country',
  link: '#',
  year: '2024'
};

/**
 * Maps content for a specific section type
 * @param {Object} content - Raw content object from project.json
 * @param {string} sectionType - Section type (e.g., 'hero', 'services')
 * @returns {Object} Mapped content with design hints applied
 */
export function mapContent(content, sectionType) {
  if (!content || typeof content !== 'object') {
    return {};
  }

  const sectionData = content[sectionType];

  if (!sectionData) {
    return {};
  }

  // Apply design hints if present
  const designHints = sectionData.designHints;
  if (designHints) {
    return applyDesignHints(sectionData, designHints);
  }

  return sectionData;
}

/**
 * Applies design hints to content
 * @param {Object} content - Content object
 * @param {Object} designHints - Design hints to apply
 * @returns {Object} Content with design hints applied
 */
export function applyDesignHints(content, designHints) {
  if (!designHints || typeof designHints !== 'object') {
    return content;
  }

  // Add design hints as special property for templates to use
  return {
    ...content,
    _designHints: designHints,
    _className: classNameFromHints(designHints)
  };
}

/**
 * Converts design hints to Tailwind className
 * @param {Object} designHints - Design hints object
 * @returns {string} Tailwind className string
 */
export function classNameFromHints(designHints) {
  if (!designHints || typeof designHints !== 'object') {
    return '';
  }

  const classes = [];

  // Size hint affects padding
  if (designHints.size && hintClassMappings.size[designHints.size]) {
    classes.push(hintClassMappings.size[designHints.size]);
  }

  // Align hint affects text and flex alignment
  if (designHints.align && hintClassMappings.align[designHints.align]) {
    classes.push(hintClassMappings.align[designHints.align]);
  }

  // Columns hint affects grid columns
  if (designHints.columns && hintClassMappings.columns[designHints.columns]) {
    classes.push(hintClassMappings.columns[designHints.columns]);
  }

  // Animation hint
  if (designHints.animation && hintClassMappings.animation[designHints.animation]) {
    classes.push(hintClassMappings.animation[designHints.animation]);
  }

  // Style and layout hints are handled separately by templates
  // These don't map directly to className

  return classes.join(' ');
}

/**
 * Returns placeholder content for a section and field type
 * @param {string} sectionType - Section type (e.g., 'hero', 'services')
 * @param {string} fieldType - Field type (optional, for specific field)
 * @returns {Object|string} Placeholder content
 */
export function getPlaceholder(sectionType, fieldType) {
  // If specific field type requested, return simple placeholder
  if (fieldType && simplePlaceholders[fieldType]) {
    return simplePlaceholders[fieldType];
  }

  // Return full section placeholder
  if (placeholderContent[sectionType]) {
    return placeholderContent[sectionType];
  }

  // Default to simple text placeholder
  return simplePlaceholders.text || 'Placeholder content';
}

/**
 * Maps content with fallback to placeholder if missing
 * @param {Object} content - Raw content object from project.json
 * @param {string} sectionType - Section type (e.g., 'hero', 'services')
 * @returns {Object} Mapped content with fallback applied
 */
export function mapContentWithFallback(content, sectionType) {
  const mapped = mapContent(content, sectionType);

  // If mapped content is empty, return placeholder
  if (Object.keys(mapped).length === 0) {
    return getPlaceholder(sectionType);
  }

  return mapped;
}

/**
 * Maps multiple sections at once
 * @param {Object} content - Raw content object from project.json
 * @param {string[]} sectionTypes - Array of section types to map
 * @returns {Object} Object with mapped sections
 */
export function mapMultipleSections(content, sectionTypes) {
  const result = {};

  for (const sectionType of sectionTypes) {
    result[sectionType] = mapContentWithFallback(content, sectionType);
  }

  return result;
}
