/**
 * Content Validator Utility
 *
 * Validates JSON content structure for template rendering.
 * Ensures required fields exist and have correct types before template rendering.
 * Provides warnings for optional missing fields.
 *
 * Exports:
 * - validateContent(content) - Validates entire content object
 * - validateField(value, schema) - Validates individual field
 * - validateDesignHints(designHints) - Validates design hints object
 */

/**
 * Validation schemas for each section type
 * Defines required and optional fields with their types
 */
const sectionSchemas = {
  hero: {
    headline: { type: 'string', required: true },
    subheadline: { type: 'string', required: true },
    cta: {
      type: 'object',
      required: true,
      properties: {
        text: { type: 'string', required: true },
        link: { type: 'string', required: true }
      }
    },
    image: { type: 'string', required: false },
    trust: {
      type: 'object',
      required: false,
      properties: {
        ratings: { type: 'string', required: false },
        customerCount: { type: 'string', required: false }
      }
    }
  },

  stats: {
    items: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        label: { type: 'string', required: true },
        value: { type: 'string', required: true }
      }
    }
  },

  services: {
    title: { type: 'string', required: true },
    subtitle: { type: 'string', required: false },
    items: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        title: { type: 'string', required: true },
        description: { type: 'string', required: true },
        icon: { type: 'string', required: false }
      }
    }
  },

  features: {
    title: { type: 'string', required: true },
    items: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        title: { type: 'string', required: true },
        description: { type: 'string', required: true }
      }
    }
  },

  testimonials: {
    title: { type: 'string', required: true },
    items: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        name: { type: 'string', required: true },
        location: { type: 'string', required: false },
        text: { type: 'string', required: true },
        rating: { type: 'number', required: false }
      }
    }
  },

  contact: {
    title: { type: 'string', required: true },
    subtitle: { type: 'string', required: false },
    phone: { type: 'string', required: true },
    email: { type: 'string', required: true },
    address: { type: 'string', required: false },
    hours: { type: 'string', required: false }
  },

  // HomeV2 specific sections
  socialProof: {
    title: { type: 'string', required: true },
    testimonials: {
      type: 'array',
      required: false,
      minLength: 1,
      itemType: 'object',
      properties: {
        name: { type: 'string', required: true },
        text: { type: 'string', required: true },
        rating: { type: 'number', required: false }
      }
    },
    logos: {
      type: 'array',
      required: false,
      itemType: 'string'
    }
  },

  benefits: {
    title: { type: 'string', required: true },
    subtitle: { type: 'string', required: false },
    items: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        title: { type: 'string', required: true },
        description: { type: 'string', required: true }
      }
    }
  },

  pricing: {
    title: { type: 'string', required: true },
    subtitle: { type: 'string', required: false },
    tiers: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        name: { type: 'string', required: true },
        price: { type: 'string', required: true },
        period: { type: 'string', required: false },
        highlighted: { type: 'boolean', required: false },
        features: {
          type: 'array',
          required: true,
          minLength: 1,
          itemType: 'string'
        },
        ctaText: { type: 'string', required: true },
        ctaLink: { type: 'string', required: true }
      }
    }
  },

  cta: {
    headline: { type: 'string', required: true },
    offer: { type: 'string', required: true },
    text: { type: 'string', required: true },
    link: { type: 'string', required: true }
  },

  // HomeV3 specific sections
  story: {
    title: { type: 'string', required: true },
    paragraphs: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'string'
    },
    timeline: {
      type: 'array',
      required: false,
      itemType: 'object',
      properties: {
        year: { type: 'string', required: true },
        event: { type: 'string', required: true }
      }
    },
    image: { type: 'string', required: false }
  },

  values: {
    title: { type: 'string', required: true },
    items: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        title: { type: 'string', required: true },
        description: { type: 'string', required: true },
        icon: { type: 'string', required: false }
      }
    }
  },

  team: {
    title: { type: 'string', required: true },
    subtitle: { type: 'string', required: false },
    members: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'object',
      properties: {
        name: { type: 'string', required: true },
        role: { type: 'string', required: true },
        bio: { type: 'string', required: true },
        photo: { type: 'string', required: false }
      }
    }
  },

  gallery: {
    title: { type: 'string', required: true },
    items: {
      type: 'array',
      required: true,
      minLength: 1,
      itemType: 'string'
    }
  },

  community: {
    title: { type: 'string', required: true },
    text: { type: 'string', required: false },
    metrics: {
      type: 'array',
      required: false,
      itemType: 'object',
      properties: {
        value: { type: 'string', required: true },
        label: { type: 'string', required: true }
      }
    },
    testimonials: {
      type: 'array',
      required: false,
      minLength: 1,
      itemType: 'object',
      properties: {
        name: { type: 'string', required: true },
        text: { type: 'string', required: true },
        location: { type: 'string', required: false }
      }
    }
  }
};

/**
 * Known design hint keys
 */
const knownHintKeys = ['size', 'align', 'layout', 'columns', 'style', 'animation'];
const validHintValues = {
  size: ['small', 'medium', 'large'],
  align: ['left', 'center', 'right'],
  layout: ['grid', 'list', 'cards'],
  columns: [2, 3, 4, 6],
  style: ['minimal', 'detailed', 'compact'],
  animation: ['none', 'fade-in', 'slide-up']
};

/**
 * Validates a single field against schema
 * @param {*} value - The value to validate
 * @param {Object} schema - The schema to validate against
 * @returns {Object} { valid: boolean, error: string }
 */
export function validateField(value, schema) {
  if (!schema) {
    return { valid: true };
  }

  // Check if required
  if (schema.required && (value === undefined || value === null)) {
    return { valid: false, error: 'Required field is missing' };
  }

  // Skip validation if optional and not present
  if (!schema.required && (value === undefined || value === null)) {
    return { valid: true };
  }

  // Validate type
  if (schema.type) {
    const actualType = Array.isArray(value) ? 'array' : typeof value;

    if (actualType !== schema.type) {
      return {
        valid: false,
        error: `Expected type ${schema.type}, got ${actualType}`
      };
    }
  }

  // Validate array properties
  if (schema.type === 'array') {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      return {
        valid: false,
        error: `Array must have at least ${schema.minLength} items, got ${value.length}`
      };
    }

    // Validate array items if itemType specified
    if (schema.itemType && value.length > 0) {
      if (schema.itemType === 'object' && schema.properties) {
        // Validate first item as sample
        const sampleValidation = validateObject(value[0], schema.properties);
        if (!sampleValidation.valid) {
          return {
            valid: false,
            error: `Array items are invalid: ${sampleValidation.error}`
          };
        }
      } else if (schema.itemType !== 'object' && value.some(item => typeof item !== schema.itemType)) {
        return {
          valid: false,
          error: `Array must contain only ${schema.itemType} type items`
        };
      }
    }
  }

  // Validate object properties
  if (schema.type === 'object' && schema.properties) {
    return validateObject(value, schema.properties);
  }

  return { valid: true };
}

/**
 * Validates an object's properties
 * @param {Object} obj - The object to validate
 * @param {Object} properties - Property schemas
 * @returns {Object} { valid: boolean, error: string }
 */
function validateObject(obj, properties) {
  if (!obj || typeof obj !== 'object') {
    return { valid: false, error: 'Value is not an object' };
  }

  for (const [key, propertySchema] of Object.entries(properties)) {
    const result = validateField(obj[key], propertySchema);
    if (!result.valid) {
      return {
        valid: false,
        error: `Property '${key}' is invalid: ${result.error}`
      };
    }
  }

  return { valid: true };
}

/**
 * Validates entire content object
 * @param {Object} content - Content object to validate
 * @returns {Object} { valid: boolean, errors: string[], warnings: string[] }
 */
export function validateContent(content) {
  const errors = [];
  const warnings = [];

  if (!content || typeof content !== 'object') {
    return {
      valid: false,
      errors: ['Content must be an object'],
      warnings: []
    };
  }

  // Validate each section if present
  for (const [sectionName, sectionSchema] of Object.entries(sectionSchemas)) {
    const sectionData = content[sectionName];

    if (!sectionData) {
      // Only warn about missing common sections
      if (['hero', 'services', 'contact'].includes(sectionName)) {
        warnings.push(`Optional section '${sectionName}' is missing`);
      }
      continue;
    }

    const result = validateField(sectionData, sectionSchema);
    if (!result.valid) {
      errors.push(`Section '${sectionName}': ${result.error}`);
    }
  }

  // Validate design hints if present
  if (content.designHints !== undefined) {
    const designHintsResult = validateDesignHints(content.designHints);
    if (!designHintsResult.valid) {
      errors.push(...designHintsResult.errors);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Validates design hints object
 * @param {Object} designHints - Design hints to validate
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validateDesignHints(designHints) {
  const errors = [];

  if (!designHints || typeof designHints !== 'object') {
    return { valid: true, errors: [] }; // designHints is optional
  }

  for (const [key, value] of Object.entries(designHints)) {
    // Check if hint key is known
    if (!knownHintKeys.includes(key)) {
      errors.push(`Unknown design hint key: '${key}'`);
      continue;
    }

    // Check if hint value type is correct for this key
    const expectedType = key === 'columns' ? 'number' : 'string';
    if (typeof value !== expectedType) {
      errors.push(`Design hint '${key}' must be a ${expectedType}, got ${typeof value}`);
      continue;
    }

    // Check if value is valid for this hint key
    const validValues = validHintValues[key];
    if (validValues && !validValues.includes(value)) {
      errors.push(
        `Invalid design hint value for '${key}': '${value}'. Valid values: ${validValues.join(', ')}`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
