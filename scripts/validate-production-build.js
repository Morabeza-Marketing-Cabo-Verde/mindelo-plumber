import fs from 'fs';
import path from 'path';

const distDir = path.join(process.cwd(), 'project', 'dist');
const errors = [];
const warnings = [];

console.log('🔍 Validating production build...\n');

// Check 1: HTML exists
const htmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(htmlPath)) {
  errors.push('❌ index.html not found');
} else {
  const html = fs.readFileSync(htmlPath, 'utf-8');
  const size = fs.statSync(htmlPath).size;

  console.log(`✅ index.html found (${(size / 1024).toFixed(2)} KB)`);

  // Check 2: HTML contains critical elements
  const criticalChecks = [
    { name: '<title>', regex: /<title>/ },
    { name: '<meta charset>', regex: /<meta\s+charset/i },
    { name: '<meta name="viewport">', regex: /<meta\s+name=["']viewport/i },
    { name: 'CSS bundle', regex: /_astro\/.*\.css/ },
  ];

  criticalChecks.forEach(check => {
    if (!check.regex.test(html)) {
      errors.push(`❌ Missing: ${check.name}`);
    } else {
      console.log(`✅ Contains: ${check.name}`);
    }
  });
}

// Check 3: CSS assets exist
const astroDir = path.join(distDir, '_astro');
if (!fs.existsSync(astroDir)) {
  errors.push('❌ _astro directory not found');
} else {
  const cssFiles = fs.readdirSync(astroDir).filter(f => f.endsWith('.css'));
  console.log(`\n✅ CSS assets: ${cssFiles.length} files`);

  cssFiles.forEach(file => {
    const filePath = path.join(astroDir, file);
    const size = fs.statSync(filePath).size;
    const sizeKB = (size / 1024).toFixed(2);

    if (size > 50000) { // 50KB
      warnings.push(`⚠️  ${file} is large: ${sizeKB} KB`);
    } else {
      console.log(`   ✅ ${file} (${sizeKB} KB)`);
    }
  });
}

// Check 4: No console.log in production JS
const jsFiles = fs.readdirSync(astroDir).filter(f => f.endsWith('.js'));
if (jsFiles.length > 0) {
  console.log(`\n✅ JS assets: ${jsFiles.length} files`);

  jsFiles.forEach(file => {
    const filePath = path.join(astroDir, file);
    const js = fs.readFileSync(filePath, 'utf-8');
    if (js.includes('console.log')) {
      warnings.push(`⚠️  ${file} contains console.log`);
    }
  });
}

// Summary
console.log('\n📊 Validation Summary');
console.log(`   Errors: ${errors.length}`);
console.log(`   Warnings: ${warnings.length}\n`);

if (errors.length > 0) {
  console.log('❌ ERRORS:');
  errors.forEach(e => console.log(`   ${e}`));
}

if (warnings.length > 0) {
  console.log('⚠️  WARNINGS:');
  warnings.forEach(w => console.log(`   ${w}`));
}

if (errors.length === 0 && warnings.length === 0) {
  console.log('✅ Production build validation passed!\n');
  process.exit(0);
} else if (errors.length === 0) {
  console.log('⚠️  Validation passed with warnings\n');
  process.exit(0);
} else {
  console.log('❌ Validation failed\n');
  process.exit(1);
}
