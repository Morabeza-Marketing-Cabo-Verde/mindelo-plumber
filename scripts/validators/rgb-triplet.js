import fs from 'node:fs';
import path from 'node:path';

// RGB triplet format: space-separated numbers (e.g., '255 0 0')
// NOT: #FF0000 (hex code)
// NOT: rgb(255, 0, 0) (wrapped format)
const RGB_TRIPLET = /^[0-9]+\s+[0-9]+\s+[0-9]+\s*$/;

function validateFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  const errors = [];
  const warnings = [];
  const colorVariables = [];

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed === '') return;

    // Match CSS variable definitions for colors
    const colorMatch = trimmed.match(/^--(color|font)-([a-z-]+):\s*(.+?)\s*;?$/);
    if (!colorMatch) return;

    const variableName = colorMatch[1];
    const prefix = colorMatch[2];
    const value = colorMatch[3];

    const isColor = variableName.startsWith('color');
    const isFont = variableName.startsWith('font');

    // Store variable for namespace validation
    colorVariables.push({
      name: `--${variableName}-${prefix}`,
      type: isColor ? 'color' : 'font',
      prefix,
      value
    });

    // Validate RGB triplet format
    if (isColor) {
      const isTriplet = RGB_TRIPLET.test(value);

      if (!isTriplet) {
        errors.push({
          line: index + 1,
          variable: `--${variableName}-${prefix}`,
          value,
          issue: 'Invalid RGB triplet format (must be space-separated numbers like "255 0 0", not "#FF0000" or "rgb(255,0,0)")',
          suggestion: `Convert to format: "255 0 0"`
        });
      } else {
        warnings.push({
          line: index + 1,
          variable: `--${variableName}-${prefix}`,
          value,
          status: 'Valid RGB triplet format ✓'
        });
      }
    }
  });

  // Validate namespace prefixes (prevent collisions)
  const colorPrefixes = new Set(colorVariables.filter(v => v.type === 'color').map(v => v.prefix));
  const fontPrefixes = new Set(colorVariables.filter(v => v.type === 'font').map(v => v.prefix));

  colorPrefixes.forEach(prefix => {
    if (fontPrefixes.has(prefix)) {
      errors.push({
        type: 'namespace-collision',
        prefix,
        issue: `Namespace collision detected: prefix "${prefix}" used by both color and font variables`,
        suggestion: `Use unique prefix for each type (e.g., "${prefix}-color" and "${prefix}-font")`
      });
    }
  });

  return {
    file: filePath,
    valid: errors.length === 0,
    errors,
    warnings,
    colorVariables: colorVariables.filter(v => v.type === 'color'),
    fontVariables: colorVariables.filter(v => v.type === 'font'),
    namespacePrefixes: Array.from(new Set([...colorPrefixes, ...fontPrefixes]))
  };
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error('Usage: node rgb-triplet.js <file-or-directory>');
    console.error('Example: node rgb-triplet.js src/styles/themes/');
    process.exit(1);
  }

  const target = args[0];
  let files = [];

  if (fs.statSync(target).isDirectory()) {
    // Find all CSS files in directory
    const entries = fs.readdirSync(target, { recursive: true });
    files = entries.filter(f => f.endsWith('.css') || f.endsWith('.scss')).map(f => path.join(target, f));
  } else {
    files = [target];
  }

  console.log(`\n🔍 Validating ${files.length} file(s)...\n`);

  let totalErrors = 0;
  let totalValid = 0;

  files.forEach(file => {
    const result = validateFile(file);

    if (result.errors.length === 0) {
      totalValid++;
      console.log(`✓ ${path.relative(process.cwd(), file)}`);
      console.log(`  ${result.colorVariables.length} color variables validated\n`);
    } else {
      totalErrors++;
      console.log(`✗ ${path.relative(process.cwd(), file)}`);
      console.log(`  Errors: ${result.errors.length}`);

      result.errors.forEach(error => {
        if (error.type === 'namespace-collision') {
          console.log(`    ⚠️  ${error.issue}`);
          console.log(`       ${error.suggestion}\n`);
        } else {
          console.log(`    Line ${error.line}: --${error.variable}: ${error.value}`);
          console.log(`    ${error.issue}`);
          console.log(`    ${error.suggestion}\n`);
        }
      });
    }
  });

  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`Summary: ${totalValid} valid, ${totalErrors} with errors\n`);

  if (totalErrors > 0) {
    console.error('❌ Validation failed. Fix the issues above and run again.');
    process.exit(1);
  } else {
    console.log('✅ All color variables use valid RGB triplet format.');
    console.log('✅ No namespace collisions detected.\n');
  }
}

// Always run main when script is executed
main();

export { validateFile, RGB_TRIPLET };
