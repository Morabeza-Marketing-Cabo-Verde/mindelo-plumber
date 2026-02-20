# Cloudflare Pages Custom Domain Setup

## Overview
This guide explains how to add custom domains automatically when deploying Cloudflare Pages projects.

## Option 1: Manual Dashboard Setup (Recommended)

1. **After Deployment Complete**
   - Visit: https://dash.cloudflare.com/
   - Navigate to: Workers & Pages → Pages
   - Find your project (e.g., `nairobi-plumbing-solutions`)
   - Click **Custom Domains** → **Set up a custom domain**

2. **Add Domain**
   - Enter: `wazibiz.co.ke`
   - Click **Activate domain**

3. **Configure DNS**
   - Cloudflare will provide DNS records to add
   - Type: CNAME
   - Name: `wazibiz.co.ke`
   - Value: `<project-name>.pages.dev`
   - TTL: Auto (or 3600)

## Option 2: Using Cloudflare API

### Step 1: Create API Token

1. Visit: https://dash.cloudflare.com/profile/api-tokens
2. Click **Create Token**
3. Configure:
   - Name: `Wazibiz Pages API`
   - Permissions: Account > Cloudflare Pages > Edit
4. Click **Continue to summary** → **Create Token**
5. Copy the token (you won't see it again!)

### Step 2: Use the Helper Script

The helper script `scripts/add-custom-domain.js` is available for adding custom domains via API.

**Usage:**
```bash
# Set your API token
export CLOUDFLARE_API_TOKEN=your_token_here

# Add custom domain to project
npm run deploy:custom-domain nairobi-plumbing-solutions wazibiz.co.ke
```

**Or directly:**
```bash
CLOUDFLARE_API_TOKEN=your_token node scripts/add-custom-domain.js <project-name> <domain>
```

**Parameters:**
- `<project-name>`: Cloudflare Pages project name (e.g., `nairobi-plumbing-solutions`)
- `<domain>`: Custom domain (e.g., `wazibiz.co.ke`)

## Option 3: Automated Deployment Script

Create a deployment script that builds, deploys, and adds custom domain:

**Create `scripts/deploy-with-domain.sh`:**
```bash
#!/bin/bash
PROJECT_NAME=$1
CUSTOM_DOMAIN=wazibiz.co.ke

echo "Building..."
npm run build

echo "Deploying..."
npx wrangler pages deploy dist --project-name=$PROJECT_NAME --commit-dirty=true

echo "Adding custom domain..."
if [ -n "$CLOUDFLARE_API_TOKEN" ]; then
  CLOUDFLARE_API_TOKEN=$CLOUDFLARE_API_TOKEN npm run deploy:custom-domain $PROJECT_NAME $CUSTOM_DOMAIN
else
  echo "⚠️  Set CLOUDFLARE_API_TOKEN to add custom domain automatically"
fi

echo "✅ Deployment complete!"
echo "Project: https://$PROJECT_NAME.pages.dev"
echo "Custom Domain: https://$CUSTOM_DOMAIN"
```

**Usage:**
```bash
export CLOUDFLARE_API_TOKEN=your_token
./scripts/deploy-with-domain.sh nairobi-plumbing-solutions
```

## Current Wazibiz Domains

Your account already has these domains configured:
- `wbdesign.wazibiz.co.ke` → `wbdesign` project
- `wazigarden.wazibiz.co.ke` → `wazigarden` project

## Recommended Workflow

For each new project:

1. **Create Project with Client Name**
   ```bash
   npx wrangler pages project create <client-name>-services
   ```

2. **Deploy Site**
   ```bash
   npm run deploy -- --project-name=<client-name>-services
   ```

3. **Add Custom Domain** (Choose one option)
   - **Manual**: Go to Cloudflare Dashboard → Pages → Custom Domains
   - **API**: Run helper script with API token
   - **Automated**: Use deploy-with-domain.sh script

## Example: Full Deployment Flow

```bash
# 1. Set API token (once per session)
export CLOUDFLARE_API_TOKEN=your_api_token

# 2. Deploy new client site
npm run deploy -- --project-name=nairobi-electrician-services

# 3. Add custom domain
npm run deploy:custom-domain nairobi-electrician-services wazibiz.co.ke

# Result:
# - https://nairobi-electrician-services.pages.dev
# - https://wazibiz.co.ke (after DNS propagation)
```

## Notes

- DNS propagation can take 24-48 hours for new domains
- Cloudflare will provide DNS records after domain activation
- SSL certificates are automatically generated for custom domains
- Subdomains can use the same root domain (e.g., `plumber.wazibiz.co.ke`)

## Troubleshooting

**Domain not working after 24 hours:**
1. Check DNS records in Cloudflare Dashboard
2. Verify nameservers are pointing to Cloudflare
3. Check for typos in domain configuration

**API Token Errors:**
- Ensure token has "Cloudflare Pages > Edit" permission
- Regenerate token if needed (old tokens can't be viewed)
- Verify token is set as environment variable

**Multiple Projects on Same Domain:**
You can host multiple projects as subdomains:
- `plumber.wazibiz.co.ke` → nairobi-plumbing-solutions
- `garden.wazibiz.co.ke` → nairobi-garden-services
- `electrician.wazibiz.co.ke` → nairobi-electrician-services
