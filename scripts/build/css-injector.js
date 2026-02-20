import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Validates that theme and palette files exist
 * @param {string} themeName - Name of the theme (e.g., "Corporate-Trust-Luxe")
 * @param {string} paletteName - Name of the palette (e.g., "Gold-Orange-Poppins-Roboto-Athletic")
 * @returns {{valid: boolean, errors: string[]}} Validation result
 */
export function validateThemePalette(themeName, paletteName) {
  const errors = [];

  // Check theme file exists (try project/ first, then base src/)
  const themePaths = [
    path.join(process.cwd(), 'project/src/styles/themes', `${themeName}.css`),
    path.join(process.cwd(), 'src/styles/themes', `${themeName}.css`)
  ];

  let themePath = null;
  for (const checkPath of themePaths) {
    if (fs.existsSync(checkPath)) {
      themePath = checkPath;
      break;
    }
  }

  if (!themePath) {
    errors.push(`Theme file not found: ${themeName}.css (checked project/src/styles/themes/ and src/styles/themes/)`);
  }

  // Check palette file exists
  const palettePath = path.join(process.cwd(), 'project/src/styles/palettes', `${paletteName}.css`);
  if (!fs.existsSync(palettePath)) {
    errors.push(`Palette file not found: project/src/styles/palettes/${paletteName}.css`);
  }

  return {
    valid: errors.length === 0,
    errors,
    themePath // Return the found theme path for use in injectCSS
  };
}

/**
 * Injects theme and palette CSS into dist/injected-styles.css
 * Reads configuration from project.json and combines CSS files
 */
export function injectCSS() {
  try {
    // Read project configuration
    const projectConfigPath = path.join(process.cwd(), 'project/src/data/project.json');
    if (!fs.existsSync(projectConfigPath)) {
      throw new Error('project.json not found at project/src/data/project.json');
    }

    const projectConfig = JSON.parse(fs.readFileSync(projectConfigPath, 'utf-8'));
    const { theme, palette } = projectConfig.config;

    console.log(`📋 Reading configuration...`);
    console.log(`   Theme: ${theme}`);
    console.log(`   Palette: ${palette}`);

    // Validate theme and palette files exist
    const validation = validateThemePalette(theme, palette);
    if (!validation.valid) {
      console.error('❌ Validation failed:');
      validation.errors.forEach(error => console.error(`   ${error}`));
      throw new Error(`Theme or palette files not found`);
    }

    // Read theme CSS (using the path found during validation)
    const themeCSS = fs.readFileSync(validation.themePath, 'utf-8');
    console.log(`✅ Theme CSS loaded: ${validation.themePath}`);

    // Read palette CSS
    const palettePath = path.join(process.cwd(), 'project/src/styles/palettes', `${palette}.css`);
    const paletteCSS = fs.readFileSync(palettePath, 'utf-8');
    console.log(`✅ Palette CSS loaded: ${palettePath}`);

    // Combine CSS (theme first, then palette - palette can override theme variables)
    const combinedCSS = `/* Injected CSS for ${projectConfig.meta.title} */
/* Generated at: ${new Date().toISOString()} */

/* Theme: ${theme} */
${themeCSS}

/* Palette: ${palette} */
${paletteCSS}
`;

    // Create dist directory if it doesn't exist
    const distDir = path.join(process.cwd(), 'dist');
    if (!fs.existsSync(distDir)) {
      fs.mkdirSync(distDir, { recursive: true });
    }

    // Write combined CSS to dist/injected-styles.css
    const outputPath = path.join(distDir, 'injected-styles.css');
    fs.writeFileSync(outputPath, combinedCSS, 'utf-8');

    console.log(`✅ CSS injected: ${outputPath} (theme: ${theme}, palette: ${palette})`);
    console.log(`📊 Total size: ${combinedCSS.length} bytes`);

  } catch (error) {
    console.error(`❌ Error during CSS injection:`);
    console.error(`   ${error.message}`);
    process.exit(1);
  }
}

// Main execution block - check if running as main module
if (process.argv[1]?.endsWith('css-injector.js') || process.argv[1]?.includes('css-injector.js')) {
  injectCSS();
}
