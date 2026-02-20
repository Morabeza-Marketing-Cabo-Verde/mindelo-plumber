---
wave: 1
depends_on: []
files_modified: []
autonomous: false
---

# Plan 01: RGB Triplet Format Validation

<objective>
Create validator that ensures all color variables in palette/theme CSS files use RGB triplet format (`255 0 0`), not `#FF0000` or `rgb(255,0,0)`). This prevents cascading bugs when themes are swapped and enables Tailwind's opacity modifiers (`bg-primary/50`) to work correctly.
</objective>

<tasks>

```xml
<task id="PLAN-01-01" identifier="create-validator-script">
  <title>Create RGB Triplet Format Validator Script</title>
  <dependencies></dependencies>
  <actions>
    
    <action id="action-01-01" identifier="write-validator-file">
      <tool>bash</tool>
      <command>cat > "scripts/validators/rgb-triplet.js" &lt;&lt;'USE STRICT';

const fs = require('node:fs');
const path = require('node:path');

// RGB triplet format: space-separated numbers (e.g., '255 0 0')
// NOT: #FF0000 (hex code)
// NOT: rgb(255, 0, 0) (wrapped format)

const RGB_TRIPLET = /^[0-9]+\s+[0-9]+\s*$/;

function validateCSSVariable(variableName, cssContent, filePath) {
  // Find all --color-*: and --font-*: variable definitions
  const variablePattern = /--color-[a-z-]+:\s*([\s\S]+?=[^\s]+)?;?[\s\S]+\s*;\s*\s*\s*)/g;

  let errors = [];
  let warnings = [];
  
  let colorVariables = new Set();

  cssContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed === '') return;
    
    const match = variablePattern.exec(trimmed);
    if (!match) return;
    
    const value = match[1].trim();
    
    // Check if it's a color variable (starts with --color-)
    if (trimmed.startsWith('--color-') || trimmed.startsWith('--font-')) {
      colorVariables.add({
        name: value,
        type: trimmed.startsWith('--color-') ? 'color' : 'font',
        value: value,
        rgbFormat: value
      });
    }
  });

  // Validate RGB triplet format
  colorVariables.forEach(variable => {
    // Must be space-separated numbers: e.g., "255 0 0" not "255,0,0"
    // Must NOT use hex codes: #00FF00
    // Must NOT use rgb() wrapper: "rgb(255, 0, 0)"
    
    const isTriplet = RGB_TRIPLET.test(variable.rgbFormat);
    
    if (!isTriplet) {
      errors.push({
        variable: variable.name,
        value: variable.value,
        issue: 'Invalid RGB triplet format (must be space-separated numbers like "255 0 0", not "#FF0000" or "rgb(255,0,0)")'
      });
      
      warnings.push({
        variable: variable.name,
        value: variable.value,
        warning: 'Suggest: Convert to "255 0 0" format'
      });
    } else {
      warnings.push({
        variable: variable.name,
        value: variable.value,
        warning: 'Valid RGB triplet format'
      });
    }
  });

  // Validate namespace prefixes
  const colorVariables = Array.from(colorVariables).filter(v => v.type === 'color');
  const fontVariables = Array.from(colorVariables).filter(v => v.type === 'font');
  
  const prefixes = new Set();
  
  colorVariables.forEach(variable => {
    const prefix = variable.name.split('-')[1]; // Everything before first hyphen
    if (prefixes.has(prefix)) {
      errors.push({
        variable: variable.name,
        issue: `Namespace collision detected: prefix "${prefix}" already used by ${colorVariables.find(v => v.name.startsWith(prefix)).type} === v.type} variables`,
        suggestion: 'Suggest using unique prefix (e.g., "${prefix}1", "${prefix}2")'
      });
    }
    prefixes.add(prefix);
  });
  
  fontVariables.forEach(variable => {
    const prefix = variable.name.split('-')[1];
    if (prefixes.has(prefix)) {
      errors.push({
        variable: variable.name,
        issue: `Namespace collision detected: prefix "${prefix}" already used by ${fontVariables.find(v => v.name.startsWith(prefix)).type} === v.type} variables`,
        suggestion: 'Suggest using unique prefix (e.g., "${prefix}1", "${prefix}2")'
      });
    }
    prefixes.add(prefix);
  });

  // Return results
  const result = {
    valid: errors.length === 0,
    errors: errors,
    warnings: warnings,
    file: filePath,
    colorVariables: Array.from(colorVariables),
    fontVariables: Array.from(fontVariables),
    prefixes: Array.from(prefixes)
  };

  console.log('Validation complete:', result);
  
  process.exit(0);
}
      </command>
    </action>
  </actions>
</task>
```xml
