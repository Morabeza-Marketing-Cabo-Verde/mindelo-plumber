# Cloudflare Pages Deployment Guide

## Prerequisites

- Cloudflare account with Pages access
- Node.js 18+ installed
- Project configured with Wrangler CLI

## Local Deployment Preview

1. Build the project:
   ```bash
   npm run build:prod
   ```

2. Start local preview:
   ```bash
   npm run preview:local
   ```

3. Visit http://localhost:8788

## Cloudflare Pages Deployment

### Option 1: Manual Deployment via Wrangler CLI

1. Install Wrangler globally (if not installed):
   ```bash
   npm install -g wrangler
   ```

2. Login to Cloudflare:
   ```bash
   wrangler login
   ```

3. Deploy to Cloudflare Pages:
   ```bash
   npm run deploy:prod
   ```

### Option 2: Git Integration (Recommended)

1. Push code to GitHub repository

2. Create new Cloudflare Pages project:
   - Log in to Cloudflare Dashboard
   - Go to Workers & Pages
   - Create application > Pages
   - Connect to Git > Select repository

3. Configure build settings:
   - Build command: `cd project && npm install && npm run build`
   - Build output directory: `dist`
   - Root directory: `/`

4. Click "Save and Deploy"

## Build Configuration

- **Build command**: `cd project && npm install && npm run build`
- **Output directory**: `project/dist`
- **Public assets**: `project/public`

## Rollback Instructions

If deployment fails or breaks the site:

1. Rollback via Cloudflare Dashboard:
   - Go to Pages project
   - Click on deployment history
   - Select previous successful deployment
   - Click "Rollback"

2. Or redeploy previous commit:
   ```bash
   git checkout <previous-commit-hash>
   npm run deploy:prod
   ```

## Troubleshooting

**Build fails:**
- Check Node.js version: `node --version` (must be 18+)
- Clear node_modules: `rm -rf node_modules && npm install`
- Check wrangler.toml configuration

**Deploy fails:**
- Verify Wrangler authentication: `wrangler whoami`
- Check project name matches Cloudflare Pages project
- Verify dist/ directory exists and contains index.html

**Site loads but CSS missing:**
- Check _astro/ assets were generated
- Verify file paths in index.html are correct
- Check browser console for 404 errors on CSS files
