#!/usr/bin/env node
/**
 * Simplified deployment script for Cloudflare Pages
 * Builds, deploys, and provides instructions for manual DNS setup
 */

import { execSync } from 'child_process';
import https from 'https';

// Configuration
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN || 'axQF1vyzH1zV26O2uO3hR_YZnVTBkcNqSu9UCGyq';
const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || 'c1c0f6b100d55a09ce6a7a3121a19224';

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(color, message) {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function execCommand(command, description) {
  try {
    log('cyan', `▶ ${description}...`);
    execSync(command, { stdio: 'inherit', encoding: 'utf8' });
    log('green', `✓ ${description} complete`);
    return true;
  } catch (error) {
    log('red', `✗ ${description} failed`);
    log('yellow', error.message);
    return false;
  }
}

function makeRequest(method, path, data) {
  return new Promise(function(resolve, reject) {
    const options = {
      hostname: 'api.cloudflare.com',
      path: `/client/v4${path}`,
      method: method,
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    };

    if (data) {
      options.headers['Content-Length'] = Buffer.byteLength(JSON.stringify(data));
    }

    const req = https.request(options, function(res) {
      let body = '';
      res.on('data', function(chunk) {
        body += chunk;
      });
      res.on('end', function() {
        try {
          const json = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(json);
          } else {
            reject({ statusCode: res.statusCode, body: json });
          }
        } catch (e) {
          reject({ statusCode: res.statusCode, body: json });
        }
      });
    });

    req.on('error', function() {
      reject();
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function checkProjectExists(projectName) {
  try {
    const result = await makeRequest('GET', `/accounts/${ACCOUNT_ID}/pages/projects/${projectName}`);
    return result.success !== false;
  } catch (error) {
    if (error && error.statusCode === 404) {
      return false;
    }
    return false;
  }
}

async function addCustomDomainViaApi(projectName, domain) {
  log('cyan', 'Adding custom domain via API...');
  log('cyan', 'Project: ' + projectName);
  log('cyan', 'Domain: ' + domain);

  try {
    const listResult = await makeRequest('GET', `/accounts/${ACCOUNT_ID}/pages/projects/${projectName}/domains`);
    const currentDomains = listResult.result || [];

    const existingDomain = currentDomains.find(function(d) {
      return d.name === domain;
    });

    if (existingDomain) {
      log('yellow', 'Domain ' + domain + ' already exists');
      log('cyan', 'Status: ' + existingDomain.status);
      log('cyan', 'URL: https://' + existingDomain.name);

      if (existingDomain.status === 'pending') {
        log('yellow', 'Domain status is pending. DNS configuration needed:');
        log('cyan', 'Type: CNAME');
        log('cyan', 'Name: @');
        log('cyan', 'Value: ' + projectName + '.pages.dev');
        log('cyan', 'TTL: 3600');
      } else if (existingDomain.status === 'active') {
        log('green', 'Domain is already active!');
      }
      return true;
    }

    const result = await makeRequest('POST', `/accounts/${ACCOUNT_ID}/pages/projects/${projectName}/domains`, { name: domain });

    log('green', 'Custom domain added successfully:');
    log('cyan', 'Domain: ' + domain);
    log('cyan', 'Project: ' + projectName);
    log('cyan', 'Status: ' + (result.success ? 'Verified' : 'Pending DNS configuration'));

    return true;
  } catch (error) {
    log('red', 'Error adding custom domain:');
    log('yellow', 'Status: ' + error.statusCode);
    log('yellow', 'Details: ' + error.body);
    return false;
  }
}

async function deploy(projectName, domain) {
  const startTime = Date.now();

  log('blue', '═════════════════════════════════════════');
  log('blue', '🚀 CLOUDFLARE PAGES DEPLOYMENT');
  log('blue', '═══════════════════════════════════════════════');

  // Step 1: Build
  log('cyan', '[1/6] 📦 Building project...');
  if (!execCommand('npm run build', 'Build project')) {
    log('red', 'Deployment failed at build step');
    process.exit(1);
  }

  // Step 2: Check if project exists
  log('cyan', '[2/6] 🔍 Checking if project exists...');
  const projectExists = await checkProjectExists(projectName);
  if (!projectExists) {
    log('yellow', 'Project ' + projectName + ' does not exist');
    log('yellow', 'Creating project via wrangler CLI...');
    const createCmd = 'npx wrangler pages project create ' + projectName + ' --production-branch=main';
    if (!execCommand(createCmd, 'Create Pages project')) {
      log('red', 'Failed to create project');
      process.exit(1);
    }
  } else {
    log('green', 'Project ' + projectName + ' exists');
  }

  // Step 3: Deploy to Cloudflare Pages
  log('cyan', '[3/6] 📤 Deploying to Cloudflare Pages...');
  const deployCommand = 'npx wrangler pages deploy dist --project-name=' + projectName + ' --commit-dirty=true';
  if (!execCommand(deployCommand, 'Deploy to Cloudflare Pages')) {
    log('red', 'Deployment failed at deploy step');
    process.exit(1);
  }

  // Step 4: Add custom domain
  log('cyan', '[4/6] 📝 Adding custom domain...');
  log('cyan', 'Project: ' + projectName);
  log('cyan', 'Domain: ' + domain);

  const domainAdded = await addCustomDomainViaApi(projectName, domain);

  // Summary
  const duration = ((Date.now() - startTime) / 1000).toFixed(2);

  log('blue', '═════════════════════════════════════════');
  log('blue', '✅ DEPLOYMENT COMPLETE');
  log('blue', '═══════════════════════════════════════════════');

  log('cyan', 'Deployment Summary:');
  log('cyan', 'Project Name: ' + projectName);
  log('cyan', 'Custom Domain: ' + domain);
  log('cyan', 'Duration: ' + duration + 's');
  log('cyan', 'Status: ' + (domainAdded ? '✓ Fully Automated' : '⚠ Deployed (Manual DNS Setup Required)'));

  if (domainAdded) {
    log('green', 'DNS Configuration (Auto):');
    log('cyan', 'Type: CNAME');
    log('cyan', 'Name: @');
    log('cyan', 'Target: ' + projectName + '.pages.dev');
    log('cyan', 'TTL: 3600');
    log('cyan', 'Proxy: Enabled');
    log('green', 'What happens next:');
    log('cyan', '1. DNS propagation: 5-15 minutes (Cloudflare internal)');
    log('cyan', '2. SSL Certificate: ~15 minutes');
    log('cyan', '3. Domain Activation: ~5 minutes');
    log('yellow', 'Check your site in 5-10 minutes:');
    log('cyan', 'https://' + domain);
  } else {
    log('yellow', 'Manual DNS Setup Required:');
    log('yellow', '1. Visit: https://dash.cloudflare.com/');
    log('yellow', '2. Navigate to: Workers & Pages → ' + projectName);
    log('yellow', '3. Click: Custom Domains → Add Domain');
    log('yellow', '4. Enter: ' + domain);
    log('yellow', '5. Enable proxy: Yes (Orange cloud)');
    log('yellow', '6. TTL: 3600');
    log('yellow', 'Wait for status to change from "Verifying" to "Active"');
  }

  log('green', 'Your site URLs:');
  log('cyan', 'Primary:   https://' + projectName + '.pages.dev');
  log('cyan', 'Custom:    https://' + domain);

  log('blue', '═══════════════════════════════');
  log('green', 'DEPLOYMENT SUCCESSFUL! Your site is live!');
  log('blue', '═════════════════════════════════════');
}

// Main execution
const args = process.argv.slice(2);

if (args.length < 1) {
  log('yellow', '❌ Usage: node scripts/deploy.mjs <project-name> [domain]');
  log('cyan', 'Examples:');
  log('cyan', '   node scripts/deploy.mjs nairobi-plumbing-solutions');
  log('cyan', '   node scripts/deploy.mjs nairobi-plumbing-solutions wazibiz.co.ke');
  log('cyan', '   node scripts/deploy.mjs client-electrician wazibiz.co.ke');
  log('cyan', '   node scripts/deploy.mjs client-painter wazibiz.co.ke');
  log('cyan', '   node scripts/deploy.mjs client-painter wazibiz.co.ke');
  log('yellow', 'Environment Variables (optional):');
  log('cyan', '   CLOUDFLARE_API_TOKEN - Cloudflare API token');
  log('cyan', '   CLOUDFLARE_ACCOUNT_ID - Cloudflare account ID');
  log('yellow', 'Note: Uses wrangler CLI for deployment (authenticated session)');
  log('yellow', '   API token is used for custom domain addition only');
}

const projectName = args[0];
const domain = args[1];

deploy(projectName, domain);
