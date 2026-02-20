/**
 * Theme-Palette Compatibility Matrix Validator
 *
 * Validates that theme and palette CSS files can combine without conflicts
 * and that all required CSS variables are present in valid RGB triplet format.
 *
 * This ensures the split styling architecture works correctly:
 * - Themes (visual patterns): layout, spacing, typography
 * - Palettes (brand colors): color schemes, brand identity
 */

import postcss from 'postcss';
import { readFileSync, readdirSync, existsSync } from 'fs';
import path from 'path';

// Theme and palette definitions from project architecture
const THEMES_DIR = path.join(process.cwd(), 'src/styles/themes');
const PALETTES_DIR = path.join(process.cwd(), 'project/src/styles/palettes');

// Required CSS variables that must be present in every valid combination
const REQUIRED_VARIABLES = {
  colors: [
    'primary',
    'secondary',
    'accent',
    'foreground',
    'background',
    'muted',
    'border',
    'ring'
  ],
  fonts: [
    'heading',
    'body',
    'mono'
  ],
  radius: [
    'sm',
    'md',
    'lg'
  ]
};

/**
 * Extract CSS custom properties from parsed CSS
 * @param {Object} root - PostCSS root node
 * @returns {Object} Map of property names to their values
 */
function extractCSSVariables(root) {
  const variables = {};

  root.walkDecls((decl) => {
    if (decl.prop.startsWith('--')) {
      const varName = decl.prop.replace(/^--/, '');
      variables[varName] = decl.value.trim();
    }
  });

  return variables;
}

/**
 * Check if a color value is in valid RGB triplet format
 * @param {string} value - Color value to validate
 * @returns {boolean} True if valid RGB triplet
 */
function isValidRGBTriplet(value) {
  // RGB triplet format: "255 255 255" (space-separated)
  // Also accept rgba format with additional values
  const rgbPattern = /^(\d{1,3}\s){2}\d{1,3}(\s\/\s[\d.]+)?$/;
  if (rgbPattern.test(value)) {
    const parts = value.split(/\s/);
    // Check that all RGB values are 0-255
    for (let i = 0; i < 3 && i < parts.length; i++) {
      const num = parseInt(parts[i], 10);
      if (isNaN(num) || num < 0 || num > 255) {
        return false;
      }
    }
    return true;
  }
  return false;
}

/**
 * Validate that required variables are present
 * @param {Object} variables - CSS variables map
 * @returns {Object} Missing variables and color validation results
 */
function validateRequiredVariables(variables) {
  const missing = [];
  const invalidColors = [];
  const warnings = [];

  // Check required color variables (as --color-{name})
  for (const color of REQUIRED_VARIABLES.colors) {
    const varName = `color-${color}`;
    if (!variables[varName]) {
      missing.push(varName);
    } else if (isValidRGBTriplet(variables[varName])) {
      // Valid RGB triplet
    } else {
      invalidColors.push(varName);
    }
  }

  // Check required font variables (as --font-{name})
  for (const font of REQUIRED_VARIABLES.fonts) {
    const varName = `font-${font}`;
    if (!variables[varName]) {
      missing.push(varName);
    }
  }

  // Check required radius variables (as --radius-{name})
  for (const radius of REQUIRED_VARIABLES.radius) {
    const varName = `radius-${radius}`;
    if (!variables[varName]) {
      // Missing radius is a warning, not an error
      warnings.push(varName);
    }
  }

  return { missing, invalidColors, warnings };
}

/**
 * Check for variable name conflicts between theme and palette
 * @param {Object} themeVars - Theme CSS variables
 * @param {Object} paletteVars - Palette CSS variables
 * @returns {Array} List of conflicting variable names
 */
function checkConflicts(themeVars, paletteVars) {
  const conflicts = [];

  for (const varName of Object.keys(themeVars)) {
    if (paletteVars[varName]) {
      conflicts.push(varName);
    }
  }

  return conflicts;
}

/**
 * Read and parse a CSS file
 * @param {string} filePath - Path to CSS file
 * @returns {Object|null} Parsed CSS variables or null if file doesn't exist
 */
function parseCSSFile(filePath) {
  if (!existsSync(filePath)) {
    return null;
  }

  try {
    const css = readFileSync(filePath, 'utf-8');
    const root = postcss.parse(css);
    return extractCSSVariables(root);
  } catch (error) {
    console.error(`Error parsing ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Get all theme CSS files
 * @returns {Array} List of theme file names without extension
 */
function getThemes() {
  if (!existsSync(THEMES_DIR)) {
    console.error(`Themes directory not found: ${THEMES_DIR}`);
    return [];
  }

  const files = readdirSync(THEMES_DIR)
    .filter(file => file.endsWith('.css'))
    .map(file => path.basename(file, '.css'));

  return files;
}

/**
 * Get all palette CSS files
 * @returns {Array} List of palette file names without extension
 */
function getPalettes() {
  if (!existsSync(PALETTES_DIR)) {
    console.error(`Palettes directory not found: ${PALETTES_DIR}`);
    return [];
  }

  const files = readdirSync(PALETTES_DIR)
    .filter(file => file.endsWith('.css'))
    .map(file => path.basename(file, '.css'));

  return files;
}

/**
 * Main validation function
 * Validates all theme-palette combinations
 */
async function validateThemePaletteMatrix() {
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║  Theme-Palette Compatibility Matrix Validation                      ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');

  const themes = getThemes();
  const palettes = getPalettes();

  console.log(`Found ${themes.length} theme(s): ${themes.join(', ')}`);
  console.log(`Found ${palettes.length} palette(s): ${palettes.join(', ')}`);
  console.log(`Testing ${themes.length} × ${palettes.length} = ${themes.length * palettes.length} combinations\n`);

  const results = {
    total: themes.length * palettes.length,
    passed: 0,
    failed: 0,
    combinations: []
  };

  // Validate each theme-palette combination
  for (const theme of themes) {
    const themePath = path.join(THEMES_DIR, `${theme}.css`);
    const themeVars = parseCSSFile(themePath);

    if (!themeVars) {
      console.error(`✗ Failed to load theme: ${theme}.css`);
      continue;
    }

    for (const palette of palettes) {
      const palettePath = path.join(PALETTES_DIR, `${palette}.css`);
      const paletteVars = parseCSSFile(palettePath);

      if (!paletteVars) {
        console.error(`✗ Failed to load palette: ${palette}.css`);
        continue;
      }

      // Combine theme and palette variables (palette overrides theme)
      const combinedVars = { ...themeVars, ...paletteVars };

      // Check for conflicts
      const conflicts = checkConflicts(themeVars, paletteVars);

      // Validate required variables
      const validation = validateRequiredVariables(combinedVars);

      // Determine status
      const hasErrors = validation.missing.length > 0 || validation.invalidColors.length > 0;
      const hasConflicts = conflicts.length > 0;
      const passed = !hasErrors && !hasConflicts;

      const combination = {
        theme,
        palette,
        status: passed ? 'passed' : 'failed',
        missingVariables: validation.missing,
        invalidColors: validation.invalidColors,
        warnings: validation.warnings,
        conflicts
      };

      results.combinations.push(combination);

      if (passed) {
        results.passed++;
        console.log(`✓ ${theme} + ${palette}`);
      } else {
        results.failed++;
        console.log(`✗ ${theme} + ${palette}`);
        if (validation.missing.length > 0) {
          console.log(`  Missing: ${validation.missing.join(', ')}`);
        }
        if (validation.invalidColors.length > 0) {
          console.log(`  Invalid colors: ${validation.invalidColors.join(', ')}`);
        }
        if (conflicts.length > 0) {
          console.log(`  Conflicts: ${conflicts.join(', ')}`);
        }
        if (validation.warnings.length > 0) {
          console.log(`  Warnings: ${validation.warnings.join(', ')}`);
        }
      }
    }
  }

  // Print summary
  console.log('\n╔══════════════════════════════════════════════════════════════╗');
  console.log('║  Validation Summary                                                ║');
  console.log('╚══════════════════════════════════════════════════════════════╝');
  console.log(`Total combinations: ${results.total}`);
  console.log(`Passed: ${results.passed}`);
  console.log(`Failed: ${results.failed}`);

  if (results.failed === 0) {
    console.log('\n✓ All theme-palette combinations are valid!');
    process.exit(0);
  } else {
    console.log('\n✗ Some combinations have issues. See details above.');
    process.exit(1);
  }
}

// Run validation if this script is executed directly
try {
  validateThemePaletteMatrix().catch(error => {
    console.error('Validation failed:', error);
    process.exit(1);
  });
} catch (error) {
  console.error('Error running validation:', error);
  process.exit(1);
}

export { validateThemePaletteMatrix };
