#!/usr/bin/env node

/**
 * Template Content Test Script
 *
 * Tests Nairobi plumbing content with all three templates.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('=== Template Content Test ===\n');

// Load project.json
const projectJsonPath = join(__dirname, '../data/project.json');
const projectJson = JSON.parse(readFileSync(projectJsonPath, 'utf8'));

console.log('✓ Loaded project.json');
console.log(`  Template: ${projectJson.config.template}`);
console.log();

// Test HomeV1
console.log('Test 1: HomeV1 content mapping');
const homeV1Sections = ['hero', 'stats', 'services', 'features', 'testimonials', 'contact'];
let homeV1Valid = true;

for (const section of homeV1Sections) {
  if (!projectJson.content[section]) {
    console.log(`✗ ${section}: Missing`);
    homeV1Valid = false;
  } else {
    console.log(`✓ ${section}: Present`);
  }
}

if (homeV1Valid) {
  console.log('✓ HomeV1: All sections present');
} else {
  console.log('✗ HomeV1: Some sections missing');
}
console.log();

// Test HomeV2
console.log('Test 2: HomeV2 content mapping');
const homeV2Sections = ['hero', 'socialProof', 'benefits', 'pricing', 'cta', 'contact'];
let homeV2Valid = true;

for (const section of homeV2Sections) {
  if (!projectJson.content[section]) {
    console.log(`✗ ${section}: Missing`);
    homeV2Valid = false;
  } else {
    console.log(`✓ ${section}: Present`);
  }
}

if (homeV2Valid) {
  console.log('✓ HomeV2: All sections present');
} else {
  console.log('✗ HomeV2: Some sections missing');
}
console.log();

// Test HomeV3
console.log('Test 3: HomeV3 content mapping');
const homeV3Sections = ['hero', 'story', 'values', 'team', 'gallery', 'community', 'contact'];
let homeV3Valid = true;

for (const section of homeV3Sections) {
  if (!projectJson.content[section]) {
    console.log(`✗ ${section}: Missing`);
    homeV3Valid = false;
  } else {
    console.log(`✓ ${section}: Present`);
  }
}

if (homeV3Valid) {
  console.log('✓ HomeV3: All sections present');
} else {
  console.log('✗ HomeV3: Some sections missing');
}
console.log();

// Test design hints
console.log('Test 4: Design hints presence');
const sectionsWithHints = ['hero', 'stats', 'services', 'features', 'testimonials', 'contact', 'socialProof', 'benefits', 'pricing', 'cta', 'story', 'values', 'team', 'gallery', 'community'];
let allHintsPresent = true;

for (const section of sectionsWithHints) {
  if (projectJson.content[section] && !projectJson.content[section].designHints) {
    console.log(`✗ ${section}: Missing design hints`);
    allHintsPresent = false;
  } else if (projectJson.content[section]) {
    console.log(`✓ ${section}: Design hints present`);
  }
}

if (allHintsPresent) {
  console.log('✓ Design hints present in all sections');
} else {
  console.log('✗ Some sections missing design hints');
}
console.log();

// Summary
console.log('=== Test Summary ===');
const allTestsPassed = homeV1Valid && homeV2Valid && homeV3Valid && allHintsPresent;

if (allTestsPassed) {
  console.log('✓ All templates tested successfully!');
  console.log('✓ HomeV1 passed');
  console.log('✓ HomeV2 passed');
  console.log('✓ HomeV3 passed');
  console.log('✓ Design hints verified');
  process.exit(0);
} else {
  console.log('✗ Some tests failed');
  console.log('Please review errors above');
  process.exit(1);
}
