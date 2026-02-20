import fs from 'fs';
import path from 'path';

/**
 * Validates template-layout compatibility using compatibility matrix
 * Ensures templates only pair with compatible layouts
 */

/**
 * Validates that a specific template and layout are compatible
 * @param {string} templateName - Name of the template
 * @param {string} layoutName - Name of the layout
 * @returns {{valid: boolean, compatibleLayouts: string[], recommendedLayout: string, reason: string, warnings: string[]}}
 */
export function validateLayoutCompatibility(templateName, layoutName) {
  const warnings = [];

  try {
    // Load compatibility matrix
    const matrixPath = path.join(process.cwd(), 'project/src/data/layout-compatibility.json');
    if (!fs.existsSync(matrixPath)) {
      return {
        valid: false,
        compatibleLayouts: [],
        recommendedLayout: null,
        reason: 'Compatibility matrix not found',
        warnings: ['project/src/data/layout-compatibility.json does not exist']
      };
    }

    const matrix = JSON.parse(fs.readFileSync(matrixPath, 'utf-8'));

    // Check if template exists in matrix
    if (!matrix.templates[templateName]) {
      return {
        valid: false,
        compatibleLayouts: [],
        recommendedLayout: null,
        reason: `Template "${templateName}" not found in compatibility matrix`,
        warnings: [`Available templates: ${Object.keys(matrix.templates).join(', ')}`]
      };
    }

    // Check if layout exists in matrix
    if (!matrix.layouts[layoutName]) {
      // Warning: layout exists in matrix but not compatible with template
      if (matrix.layouts[layoutName]) {
        warnings.push(`Layout "${layoutName}" exists but is not in compatible list for template "${templateName}"`);
      }

      return {
        valid: false,
        compatibleLayouts: [],
        recommendedLayout: null,
        reason: `Layout "${layoutName}" not found in compatibility matrix`,
        warnings
      };
    }

    const template = matrix.templates[templateName];
    const isCompatible = template.compatibleLayouts.includes(layoutName);

    if (isCompatible) {
      return {
        valid: true,
        compatibleLayouts: template.compatibleLayouts,
        recommendedLayout: template.recommendedLayout,
        reason: template.reason,
        warnings: []
      };
    } else {
      return {
        valid: false,
        compatibleLayouts: template.compatibleLayouts,
        recommendedLayout: template.recommendedLayout,
        reason: template.reason,
        warnings: [`Layout "${layoutName}" is not compatible with template "${templateName}"`]
      };
    }

  } catch (error) {
    return {
      valid: false,
      compatibleLayouts: [],
      recommendedLayout: null,
      reason: `Failed to validate: ${error.message}`,
      warnings: []
    };
  }
}

/**
 * Returns array of compatible layouts for a given template
 * @param {string} templateName - Name of the template
 * @returns {string[]} Array of compatible layout names
 */
export function getCompatibleLayouts(templateName) {
  try {
    const matrixPath = path.join(process.cwd(), 'project/src/data/layout-compatibility.json');
    if (!fs.existsSync(matrixPath)) {
      return [];
    }

    const matrix = JSON.parse(fs.readFileSync(matrixPath, 'utf-8'));

    if (!matrix.templates[templateName]) {
      return [];
    }

    return matrix.templates[templateName].compatibleLayouts;

  } catch (error) {
    return [];
  }
}

/**
 * Validates project.json template-layout configuration
 * @returns {{valid: boolean, template: string, layout: string, compatible: boolean, result: object}}
 */
export function validateProjectLayout() {
  try {
    // Read project configuration
    const projectConfigPath = path.join(process.cwd(), 'project/src/data/project.json');
    if (!fs.existsSync(projectConfigPath)) {
      return {
        valid: false,
        template: null,
        layout: null,
        compatible: false,
        result: { reason: 'project.json not found' }
      };
    }

    const projectConfig = JSON.parse(fs.readFileSync(projectConfigPath, 'utf-8'));
    const { template, layout } = projectConfig.config;

    // Load compatibility matrix
    const matrixPath = path.join(process.cwd(), 'project/src/data/layout-compatibility.json');
    const matrix = JSON.parse(fs.readFileSync(matrixPath, 'utf-8'));

    // Determine layout to validate
    const layoutToValidate = layout || matrix.defaultLayout;

    console.log(`📋 Validating project layout configuration...`);
    console.log(`   Template: ${template}`);
    console.log(`   Layout: ${layoutToValidate}`);

    // Validate compatibility
    const result = validateLayoutCompatibility(template, layoutToValidate);

    if (result.valid) {
      console.log(`\n✅ Layout is compatible`);
      console.log(`   Template "${template}" can use layout "${layoutToValidate}"`);
      if (layoutToValidate === result.recommendedLayout) {
        console.log(`   ✨ This is the recommended layout`);
      }
    } else {
      console.log(`\n❌ Layout is not compatible`);
      console.log(`   Template "${template}" cannot use layout "${layoutToValidate}"`);
      console.log(`   Reason: ${result.reason}`);
      console.log(`   Compatible layouts: ${result.compatibleLayouts.join(', ')}`);
      console.log(`   Recommended layout: ${result.recommendedLayout}`);
    }

    if (result.warnings.length > 0) {
      console.log(`\n⚠️  Warnings:`);
      result.warnings.forEach(warning => console.log(`   ${warning}`));
    }

    return {
      valid: result.valid,
      template,
      layout: layoutToValidate,
      compatible: result.valid,
      result
    };

  } catch (error) {
    console.error(`❌ Failed to validate project layout:`);
    console.error(`   ${error.message}`);
    return {
      valid: false,
      template: null,
      layout: null,
      compatible: false,
      result: { reason: error.message }
    };
  }
}

// Main execution block
if (process.argv[1]?.endsWith('layout-validator.js') || process.argv[1]?.includes('layout-validator.js')) {
  const result = validateProjectLayout();

  if (result.valid) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}
