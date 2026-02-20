#!/usr/bin/env node

/**
 * Content System Test Script
 *
 * Tests content validator and mapper utilities with current project.json.
 * Validates content structure and verifies mapping works correctly.
 */

import { validateContent, validateDesignHints } from '../utils/content-validator.js';
import { mapContent, mapContentWithFallback, classNameFromHints } from '../utils/content-mapper.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('=== Content System Test ===\n');

// Load project.json
const projectJsonPath = join(__dirname, '../data/project.json');
const projectJson = JSON.parse(readFileSync(projectJsonPath, 'utf8'));

console.log('✓ Loaded project.json');
console.log(`  Config: ${projectJson.config.theme} + ${projectJson.config.palette}`);
console.log(`  Template: ${projectJson.config.template}`);
console.log();

// Test 1: Validate content structure
console.log('Test 1: Validate content structure');
const validationResult = validateContent(projectJson.content);

if (validationResult.valid) {
  console.log('✓ Validation passed');
} else {
  console.log('✗ Validation failed');
  validationResult.errors.forEach(error => {
    console.log(`  Error: ${error}`);
  });
}

if (validationResult.warnings && validationResult.warnings.length > 0) {
  console.log('  Warnings:');
  validationResult.warnings.forEach(warning => {
    console.log(`    ${warning}`);
  });
}
console.log();

// Test 2: Map each section
console.log('Test 2: Map content for each section');

const sections = ['hero', 'stats', 'services', 'features', 'testimonials', 'contact'];
let allMapped = true;

for (const section of sections) {
  const mapped = mapContent(projectJson.content, section);

  if (Object.keys(mapped).length === 0) {
    console.log(`✗ ${section}: No content found`);
    allMapped = false;
  } else {
    console.log(`✓ ${section}: Mapped successfully`);

    // Check if design hints are present
    if (mapped._designHints) {
      console.log(`  Design hints: ${JSON.stringify(mapped._designHints)}`);
    } else {
      console.log(`  No design hints`);
    }

    // Check if className is generated
    if (mapped._className) {
      console.log(`  ClassName: ${mapped._className}`);
    }
  }
}
console.log();

// Test 3: Test classNameFromHints
console.log('Test 3: Test classNameFromHints with various combinations');

const hintCombinations = [
  { hints: { size: 'large', align: 'center' }, expected: 'py-20 text-center items-center' },
  { hints: { layout: 'grid', columns: 3 }, expected: 'grid-cols-1 md:grid-cols-3' },
  { hints: { size: 'small', align: 'left', layout: 'grid' }, expected: 'py-8 text-left items-start' },
  { hints: { size: 'medium', align: 'right', columns: 2 }, expected: 'py-12 text-right items-end grid-cols-1 md:grid-cols-2' }
];

let allClassesCorrect = true;

for (const test of hintCombinations) {
  const className = classNameFromHints(test.hints);
  const hasAllExpected = test.expected.split(' ').every(cls => className.includes(cls));

  if (hasAllExpected) {
    console.log(`✓ ${JSON.stringify(test.hints)} → ${className}`);
  } else {
    console.log(`✗ ${JSON.stringify(test.hints)} → ${className}`);
    console.log(`  Expected to contain: ${test.expected}`);
    allClassesCorrect = false;
  }
}
console.log();

// Test 4: Test mapContentWithFallback for missing sections
console.log('Test 4: Test mapContentWithFallback for missing sections');

const testContent = {
  hero: projectJson.content.hero
};

const mappedHero = mapContentWithFallback(testContent, 'hero');
const mappedServices = mapContentWithFallback(testContent, 'services');

console.log(`✓ Hero with fallback: ${mappedHero.headline ? mappedHero.headline.substring(0, 30) + '...' : 'fallback'}`);

if (mappedServices.title) {
  console.log(`✓ Services with fallback: ${mappedServices.title}`);
}
console.log();

// Test 5: Validate design hints in project.json
console.log('Test 5: Validate design hints in project.json');

const sectionsWithHints = ['hero', 'stats', 'services', 'features', 'testimonials', 'contact'];
let allDesignHintsValid = true;

for (const section of sectionsWithHints) {
  const sectionData = projectJson.content[section];

  if (!sectionData.designHints) {
    console.log(`⚠ ${section}: No design hints`);
    continue;
  }

  const hintValidation = validateDesignHints(sectionData.designHints);

  if (hintValidation.valid) {
    console.log(`✓ ${section}: Design hints valid`);
  } else {
    console.log(`✗ ${section}: Design hints invalid`);
    hintValidation.errors.forEach(error => {
      console.log(`  Error: ${error}`);
    });
    allDesignHintsValid = false;
  }
}
console.log();

// Summary
console.log('=== Test Summary ===');

const allTestsPassed =
  validationResult.valid &&
  allMapped &&
  allClassesCorrect &&
  allDesignHintsValid;

if (allTestsPassed) {
  console.log('✓ All tests passed!');
  console.log('Content mapping successful');
  process.exit(0);
} else {
  console.log('✗ Some tests failed');
  console.log('Please review errors above');
  process.exit(1);
}
