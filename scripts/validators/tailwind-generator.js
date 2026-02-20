/**
 * Tailwind Config Generator
 *
 * Extracts CSS custom properties from palette and theme files,
 * generates Tailwind CSS configuration mapping them to utility classes.
 *
 * Usage: node scripts/validators/tailwind-generator.js
 */

import postcss from 'postcss';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { glob } from 'glob';
import { join } from 'path';

// Configuration
const STYLES_DIR = 'src/styles';
const PROJECT_STYLES_DIR = 'project/src/styles';
const OUTPUT_FILE = 'tailwind.config.mjs';

/**
 * Extract CSS custom properties from a CSS string using PostCSS
 */
function extractVariables(css, filename) {
  const root = postcss.parse(css, { from: filename });

  const colors = {};
  const fontFamily = {};
  const borderRadius = {};
  const spacing = {};
  const boxShadow = {};

  // Walk all declarations to extract CSS custom properties
  root.walkDecls(decl => {
    const { prop, value } = decl;

    // Extract color variables (--color-*)
    if (prop.startsWith('--color-')) {
      const colorName = prop.replace('--color-', '');
      // Use rgb(var(--color-name) / <alpha-value>) format for opacity support
      colors[colorName] = `rgb(var(${prop}) / <alpha-value>)`;
    }
    // Extract font variables (--font-*)
    else if (prop.startsWith('--font-')) {
      const fontName = prop.replace('--font-', '');
      // Use var(--font-name) format for fonts
      fontFamily[fontName] = `var(${prop})`;
    }
    // Extract radius variables (--radius-*)
    else if (prop.startsWith('--radius-')) {
      const radiusName = prop.replace('--radius-', '');
      // Use var(--radius-name) format for radius
      borderRadius[radiusName] = `var(${prop})`;
    }
    // Extract spacing variables (--space-*)
    else if (prop.startsWith('--space-')) {
      const spaceName = prop.replace('--space-', '');
      // Use var(--space-name) format for spacing
      spacing[spaceName] = `var(${prop})`;
    }
    // Extract shadow variables (--shadow-*)
    else if (prop.startsWith('--shadow-')) {
      const shadowName = prop.replace('--shadow-', '');
      // Use var(--shadow-name) format for shadows
      boxShadow[shadowName] = `var(${prop})`;
    }
  });

  return { colors, fontFamily, borderRadius, spacing, boxShadow };
}

/**
 * Load all CSS files from a directory
 */
function loadCSSFiles(dir) {
  if (!existsSync(dir)) {
    console.log(`⚠️  Directory ${dir} does not exist, skipping...`);
    return '';
  }

  const files = readdirSync(dir).filter(f => f.endsWith('.css'));
  let combinedCSS = '';

  files.forEach(file => {
    const filePath = join(dir, file);
    const css = readFileSync(filePath, 'utf-8');
    combinedCSS += `/* ${file} */\n${css}\n\n`;
  });

  return combinedCSS;
}

/**
 * Main generation function
 */
function generateTailwindConfig() {
  console.log('🔧 Generating Tailwind config from CSS variables...\n');

  // Load CSS files from palettes and themes directories
  // Check both src/styles and project/src/styles for palettes
  let palettesCSS = loadCSSFiles(join(STYLES_DIR, 'palettes'));
  if (!palettesCSS) {
    palettesCSS = loadCSSFiles(join(PROJECT_STYLES_DIR, 'palettes'));
  }
  const themesCSS = loadCSSFiles(join(STYLES_DIR, 'themes'));

  // Combine all CSS
  const combinedCSS = palettesCSS + themesCSS;

  if (!combinedCSS.trim()) {
    console.error('❌ No CSS files found in src/styles/palettes, project/src/styles/palettes, or src/styles/themes');
    process.exit(1);
  }

  // Extract variables using PostCSS
  console.log('📝 Parsing CSS files with PostCSS...');
  const { colors, fontFamily, borderRadius, spacing, boxShadow } = extractVariables(combinedCSS, 'combined.css');

  // Add missing color variables for completeness
  colors['secondary-active'] = 'rgb(var(--color-secondary-active) / <alpha-value>)';
  colors['card-hover'] = 'rgb(var(--color-card-hover) / <alpha-value>)';

  // Log extracted counts
  console.log(`   ✅ ${Object.keys(colors).length} color variables extracted`);
  console.log(`   ✅ ${Object.keys(fontFamily).length} font variables extracted`);
  console.log(`   ✅ ${Object.keys(borderRadius).length} radius variables extracted`);
  console.log(`   ✅ ${Object.keys(spacing).length} spacing variables extracted`);
  console.log(`   ✅ ${Object.keys(boxShadow).length} shadow variables extracted`);

  // Calculate total utilities extracted
  const totalExtracted = Object.keys(colors).length + Object.keys(fontFamily).length + Object.keys(borderRadius).length + Object.keys(spacing).length + Object.keys(boxShadow).length;
  console.log(`\n   📊 Total utilities extracted: ${totalExtracted}`);

  // Build Tailwind config object
  const config = {
    theme: {
      extend: {
        colors,
        fontFamily,
        borderRadius: {
          ...borderRadius,
          xl: 'var(--radius-xl)',
          '2xl': 'var(--radius-2xl)',
          '3xl': 'var(--radius-3xl)',
          full: 'var(--radius-full)'
        },
        spacing,
        boxShadow: {
          ...boxShadow,
          xl: 'var(--shadow-xl)',
          inner: 'var(--shadow-inner)',
          none: 'var(--shadow-none)'
        },
        animation: {
          'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
          'blink': 'blink 1s ease-in-out infinite',
          'fade-in': 'fade-in 0.3s ease-out'
        }
      }
    }
  };

  // Write to tailwind.config.mjs
  console.log('\n💾 Writing to tailwind.config.mjs...');
  writeFileSync(OUTPUT_FILE, `export default ${JSON.stringify(config, null, 2)}\n`);

  console.log(`✅ Generated ${OUTPUT_FILE}\n`);

  // Print summary
  console.log('Generated utilities:');
  if (Object.keys(colors).length > 0) {
    console.log('   Colors:');
    Object.keys(colors).forEach(key => {
      console.log(`      - bg-${key}, text-${key}, border-${key}, etc.`);
    });
  }
  if (Object.keys(fontFamily).length > 0) {
    console.log('   Fonts:');
    Object.keys(fontFamily).forEach(key => {
      console.log(`      - font-${key}`);
    });
  }
  if (Object.keys(borderRadius).length > 0) {
    console.log('   Border radius:');
    Object.keys(borderRadius).forEach(key => {
      console.log(`      - rounded-${key}`);
    });
  }
  if (Object.keys(spacing).length > 0) {
    console.log('   Spacing:');
    Object.keys(spacing).forEach(key => {
      console.log(`      - space-${key}, p-${key}, m-${key}, etc.`);
    });
  }
  if (Object.keys(boxShadow).length > 0) {
    console.log('   Box shadow:');
    Object.keys(boxShadow).forEach(key => {
      console.log(`      - shadow-${key}`);
    });
  }

  console.log('\n✨ Tailwind config generation complete!\n');
}

// Execute generation
try {
  generateTailwindConfig();
} catch (error) {
  console.error('❌ Error generating Tailwind config:', error.message);
  console.error(error.stack);
  process.exit(1);
}
