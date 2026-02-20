/**
 * ESLint Custom Rule Plugin: Registry Pattern Enforcement
 *
 * This plugin enforces that template files import components from a central
 * registry (@/components/registry) instead of using relative paths.
 *
 * Relative imports create tight coupling and bypass the central export pattern.
 * This rule detects and reports relative imports, providing auto-fix suggestions.
 *
 * @see https://eslint.org/docs/latest/extend/custom-rules
 */

const noRelativeImportsRule = {
  meta: {
    type: "suggestion",
    docs: {
      description: "Enforce registry pattern: forbid relative imports in templates",
      recommended: true,
      url: "https://github.com/wazibiz/project/docs/registry-pattern"
    },
    fixable: "code",
    hasSuggestions: true,
    schema: [
      {
        type: "object",
        properties: {
          allowedRegistryPath: {
            type: "string",
            default: "@/components/registry"
          }
        },
        additionalProperties: false
      }
    ]
  },
  create(context) {
    const { allowedRegistryPath } = context.options[0] || {};
    const { sourceCode } = context;

    return {
      /**
       * Check all import declarations for relative paths
       * @param {import('estree').ImportDeclaration} node
       */
      ImportDeclaration(node) {
        const importSource = node.source.value;
        const isRelative = importSource.startsWith('./') || importSource.startsWith('../');

        // Skip if import is already from registry
        const isRegistry = importSource.includes('registry');

        if (isRelative && !isRegistry) {
          context.report({
            node,
            message: `Relative imports are forbidden in templates. Import from ${allowedRegistryPath} (e.g., UI.Header.V1, UI.Footer.V2) instead.`,
            suggest: [
              {
                desc: `Replace with: import { UI } from '${allowedRegistryPath}'`,
                fix(fixer) {
                  // Determine the imported specifiers
                  const specifiers = node.specifiers;
                  const hasNamedImports = specifiers.some(s => s.type === 'ImportSpecifier');
                  const hasNamespaceImport = specifiers.some(s => s.type === 'ImportNamespaceSpecifier');
                  const hasDefaultImport = specifiers.some(s => s.type === 'ImportDefaultSpecifier');

                  // Build replacement based on import type
                  let replacement = `"${allowedRegistryPath}"`;

                  // Common pattern: import { Component } from registry
                  if (hasNamedImports) {
                    replacement = `"${allowedRegistryPath}"`;
                  }
                  // import * as UI from registry
                  else if (hasNamespaceImport) {
                    replacement = `"${allowedRegistryPath}"`;
                  }
                  // import UI from registry
                  else if (hasDefaultImport) {
                    replacement = `"${allowedRegistryPath}"`;
                  }

                  return fixer.replaceText(node.source, replacement);
                }
              }
            ]
          });
        }
      }
    };
  }
};

// Export plugin with named rules
export default {
  rules: {
    "no-relative-imports": noRelativeImportsRule
  }
};
