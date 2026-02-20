#!/usr/bin/env node
/**
 * Automated deployment script for Cloudflare Pages
 * Builds, deploys, and adds custom domain automatically
 *
 * Usage: node scripts/auto-deploy.js <project-name> <domain> [custom-domain-name]
 *
 * Environment Variables:
 *   CLOUDFLARE_API_TOKEN - Required for custom domain setup
 *
 * Examples:
 *   node scripts/auto-deploy.js nairobi-plumbing-solutions wazibiz.co.ke
 *   node scripts/auto-deploy.js client-electrician wazibiz.co.ke electrician
 */

const { execSync } = require('child_process');
const https = require('https');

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

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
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

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(json);
          } else {
            reject({ statusCode: res.statusCode, body: json });
          }
        } catch (e) {
          reject({ statusCode: res.statusCode, body: body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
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

async function checkProjectExists(projectName) {
  try {
    const result = await makeRequest('GET', `/accounts/${ACCOUNT_ID}/pages/projects/${projectName}`);
    return result.success !== false;
  } catch (error) {
    if (error.statusCode === 404) {
      return false;
    }
    throw error;
  }
}

async function createProject(projectName) {
  log('cyan', `\n📝 Creating new Pages project: ${projectName}`);
  try {
    const result = await makeRequest(
      'POST',
      `/accounts/${ACCOUNT_ID}/pages/projects`,
      {
        name: projectName,
        production_branch: 'main',
      }
    );

    log('green', `✓ Project created successfully`);
    log('cyan', `   Name: ${result.name}`);
    log('cyan', `   URL: https://${result.name}.pages.dev`);
    return true;
  } catch (error) {
    log('red', `✗ Failed to create project`);
    log('yellow', `   Status: ${error.statusCode}`);
    log('yellow', `   Details:`, error.body);
    return false;
  }
}

async function addCustomDomain(projectName, domain) {
  log('cyan', `\n📝 Adding custom domain to Pages project...`);
  log('cyan', `   Project: ${projectName}`);
  log('cyan', `   Domain: ${domain}`);

  try {
    // First, get current domains
    const currentResult = await makeRequest('GET', `/accounts/${ACCOUNT_ID}/pages/projects/${projectName}/domains`);
    const currentDomains = currentResult.result || [];

    // Check if domain already exists
    const existingDomain = currentDomains.find(d => d.name === domain);
    if (existingDomain) {
      log('yellow', `⚠ Domain ${domain} already exists on project`);
      log('cyan', `   Status: ${existingDomain.status}`);
      log('cyan', `   URL: https://${existingDomain.name}`);

      if (existingDomain.status === 'pending') {
        log('yellow', `\n⏳ Domain status is pending. DNS configuration needed:`);
        log('cyan', `   Type: CNAME`);
        log('cyan', `   Name: ${domain}`);
        log('cyan', `   Value: ${projectName}.pages.dev`);
        log('cyan', `   TTL: Auto (or 3600)`);
      } else if (existingDomain.status === 'active') {
        log('green', `\n✓ Domain is already active!`);
      }
      return true;
    }

    // Add custom domain to project
    const result = await makeRequest(
      'POST',
      `/accounts/${ACCOUNT_ID}/pages/projects/${projectName}/domains`,
      { name: domain }
    );

    log('green', `\n✓ Custom domain added successfully:`);
    log('cyan', `   Domain: ${domain}`);
    log('cyan', `   Project: ${projectName}`);
    log('cyan', `   Status: ${result.success ? 'Verified' : 'Pending DNS configuration'}`);

    if (!result.success) {
      log('yellow', `\n⚠️  DNS Configuration Required:`);
      log('cyan', `   Type: CNAME`);
      log('cyan', `   Name: ${domain}`);
      log('cyan', `   Value: ${projectName}.pages.dev`);
      log('cyan', `   TTL: Auto (or 3600)`);
      log('yellow', `\n   Add this record to your DNS provider for ${domain}`);
      log('yellow', `   DNS propagation can take 24-48 hours`);
    } else {
      log('green', `\n✓ DNS is already configured correctly!`);
      log('cyan', `   Access your site at: https://${domain}`);
    }

    return true;
  } catch (error) {
    log('red', `\n✗ Error adding custom domain:`);
    log('yellow', `   Status: ${error.statusCode}`);
    log('yellow', `   Details:`, error.body);
    return false;
  }
}

async function deploy(projectName, domain) {
  log('blue', `\n═══════════════════════════════════════════════════════════════`);
  log('blue', `🚀 AUTOMATED DEPLOYMENT SCRIPT`);
  log('blue', `═════════════════════════════════════════════════════════════\n`);

  const startTime = Date.now();

  // Step 1: Build
  log('cyan', `\n[1/4] 📦 Building project...`);
  if (!execCommand('npm run build', 'Build project')) {
    log('red', '\n✗ Deployment failed at build step');
    process.exit(1);
  }

  // Step 2: Check if project exists
  log('cyan', `\n[2/4] 🔍 Checking if project exists...`);
  const projectExists = await checkProjectExists(projectName);
  if (!projectExists) {
    log('yellow', `   Project ${projectName} does not exist, creating...`);
    if (!await createProject(projectName)) {
      log('red', '\n✗ Deployment failed at project creation step');
      process.exit(1);
    }
  } else {
    log('green', `   Project ${projectName} exists`);
  }

  // Step 3: Deploy to Cloudflare Pages
  log('cyan', `\n[3/4] 📤 Deploying to Cloudflare Pages...`);
  const deployCommand = `npx wrangler pages deploy dist --project-name=${projectName} --commit-dirty=true`;
  if (!execCommand(deployCommand, 'Deploy to Cloudflare Pages')) {
    log('red', '\n✗ Deployment failed at deploy step');
    process.exit(1);
  }

  // Step 4: Add custom domain
  log('cyan', `\n[4/4] 🌐 Adding custom domain...`);
  const domainAdded = await addCustomDomain(projectName, domain);
  if (!domainAdded) {
    log('yellow', '\n⚠️  Deployment completed but custom domain setup failed');
    log('yellow', '   Please add domain manually in Cloudflare Dashboard');
  }

  // Summary
  const duration = ((Date.now() - startTime) / 1000).toFixed(2);

  log('blue', `\n═══════════════════════════════════════════════════════════════`);
  log('blue', `✅ DEPLOYMENT COMPLETE`);
  log('blue', `═════════════════════════════════════════════════════════════\n`);

  log('cyan', `📊 Deployment Summary:`);
  log('cyan', `   Project Name: ${projectName}`);
  log('cyan', `   Custom Domain: ${domain}`);
  log('cyan', `   Duration: ${duration}s`);
  log('cyan', `   Status: ${domainAdded ? '✓ Fully deployed' : '⚠ Partially deployed'}`);

  log('green', `\n🌎 Your site URLs:`);
  log('cyan', `   Primary:   https://${projectName}.pages.dev`);
  log('cyan', `   Custom:    https://${domain}`);

  if (!domainAdded) {
    log('yellow', `\n⚠️  Manual DNS Setup Required:`);
    log('yellow', `   1. Visit: https://dash.cloudflare.com/`);
    log('yellow', `   2. Workers & Pages → ${projectName}`);
    log('yellow', `   3. Custom Domains → Add domain`);
  }
}

// Main execution
const args = process.argv.slice(2);

if (args.length < 2) {
  log('yellow', '\n❌ Usage: node scripts/auto-deploy.js <project-name> <domain>');
  log('cyan', '\nExamples:');
  log('cyan', '   node scripts/auto-deploy.js nairobi-plumbing-solutions wazibiz.co.ke');
  log('cyan', '   node scripts/auto-deploy.js client-electrician wazibiz.co.ke');
  log('cyan', '\nEnvironment Variables (optional):');
  log('cyan', '   CLOUDFLARE_API_TOKEN - Cloudflare API token (has default)');
  log('cyan', '   CLOUDFLARE_ACCOUNT_ID - Cloudflare account ID (has default)');
  process.exit(1);
}

const [projectName, domain] = args;

deploy(projectName, domain);
