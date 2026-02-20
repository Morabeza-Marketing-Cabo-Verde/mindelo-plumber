#!/usr/bin/env node

/**
 * Content Validation Test Script for ES Modules
 */

import { validateContent } from '../utils/content-validator.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('=== Content Validation Test ===\n');

// Load project.json
const projectJsonPath = join(__dirname, '../data/project.json');
const projectJson = JSON.parse(readFileSync(projectJsonPath, 'utf8'));

console.log('✓ Loaded project.json');
console.log();

// Validate content
const result = validateContent(projectJson.content);

if (result.valid) {
  console.log('✓ Validation successful!');
  console.log(`  Errors: ${result.errors.length}`);
  console.log(`  Warnings: ${result.warnings.length}`);
  process.exit(0);
} else {
  console.log('✗ Validation failed!');
  console.log(`  Errors: ${result.errors.length}`);
  result.errors.forEach(error => {
    console.log(`    ${error}`);
  });
  if (result.warnings.length > 0) {
    console.log(`  Warnings:`);
    result.warnings.forEach(warning => {
      console.log(`    ${warning}`);
    });
  }
  process.exit(1);
}
