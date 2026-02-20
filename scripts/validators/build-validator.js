import fs from 'fs';
import path from 'path';
import { validateThemePalette } from '../build/css-injector.js';

/**
 * Validates build configuration (theme, palette, template)
 * Reads project.json and validates all referenced files exist
 * @returns {{valid: boolean, errors: string[], warnings: string[], config: {theme, palette, template}}}
 */
export function validateBuildConfig() {
  const errors = [];
  const warnings = [];

  try {
    // Read project configuration
    const projectConfigPath = path.join(process.cwd(), 'project/src/data/project.json');
    if (!fs.existsSync(projectConfigPath)) {
      errors.push('project.json not found at project/src/data/project.json');
      return {
        valid: false,
        errors,
        warnings,
        config: { theme: null, palette: null, template: null }
      };
    }

    const projectConfig = JSON.parse(fs.readFileSync(projectConfigPath, 'utf-8'));
    const { theme, palette, template } = projectConfig.config;

    console.log(`📋 Validating build configuration...`);
    console.log(`   Theme: ${theme}`);
    console.log(`   Palette: ${palette}`);
    console.log(`   Template: ${template}`);

    // Validate theme and palette using css-injector's validator
    const validation = validateThemePalette(theme, palette);
    if (!validation.valid) {
      errors.push(...validation.errors);
    }

    // Validate template file exists
    // Try multiple possible paths:
    // 1. project/src/templates/home/HomeV1.jsx (with home directory)
    // 2. project/src/templates/HomeV1.jsx (without directory)
    // 3. project/src/templates/HomeV1/HomeV1.jsx (with template directory)
    const templatePaths = [
      path.join(process.cwd(), 'project/src/templates/home', `${template}.jsx`),
      path.join(process.cwd(), 'project/src/templates', `${template}.jsx`),
      path.join(process.cwd(), 'project/src/templates', template, `${template}.jsx`)
    ];

    let templatePath = null;
    for (const p of templatePaths) {
      if (fs.existsSync(p)) {
        templatePath = p;
        break;
      }
    }

    if (!templatePath) {
      errors.push(`Template file not found. Tried paths:\n   - ${templatePaths.join('\n   - ')}`);
    } else {
      console.log(`   ✓ Template found: ${templatePath}`);
    }

    // Log validation summary
    console.log(`\n📊 Validation summary:`);
    if (errors.length === 0 && warnings.length === 0) {
      console.log(`   ✅ Configuration is valid`);
    } else {
      if (errors.length > 0) {
        console.log(`   ❌ Errors found: ${errors.length}`);
        errors.forEach((error, index) => console.log(`      ${index + 1}. ${error}`));
      }
      if (warnings.length > 0) {
        console.log(`   ⚠️  Warnings: ${warnings.length}`);
        warnings.forEach((warning, index) => console.log(`      ${index + 1}. ${warning}`));
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      config: { theme, palette, template }
    };

  } catch (error) {
    errors.push(`Failed to validate build configuration: ${error.message}`);
    return {
      valid: false,
      errors,
      warnings,
      config: { theme: null, palette: null, template: null }
    };
  }
}

// Main execution block - check if running as main module
// Simple check: if we can read from stdin, we're being piped; otherwise we're running directly
if (process.argv[1]?.endsWith('build-validator.js') || process.argv[1]?.includes('build-validator.js')) {
  const result = validateBuildConfig();

  if (result.valid) {
    console.log(`\n✅ Build configuration is valid`);
    process.exit(0);
  } else {
    console.log(`\n❌ Build configuration is invalid`);
    process.exit(1);
  }
}
