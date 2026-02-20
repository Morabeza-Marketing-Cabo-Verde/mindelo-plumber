# Cloudflare DNS Automation - Quick Start Guide

## Prerequisites

### 1. API Token with DNS Permissions

Your current API token only has "Edit Cloudflare Pages" permission. You need to add DNS permissions.

**Create a new token** with these permissions:
- **Zone - DNS - Edit** (Include: wazibiz.co.ke)
- **Zone - Cloudflare Pages - Edit** (Include: wazibiz.co.ke)

**Steps:**
1. Go to: https://dash.cloudflare.com/profile/api-tokens
2. Click "Create Token"
3. Use "Edit zone DNS" template
4. Add permissions:
   - Zone - DNS - Edit
   - Zone - Cloudflare Pages - Edit
5. Include specific zone: wazibiz.co.ke
6. Create and copy the token

**Update environment variable:**
```bash
export CLOUDFLARE_API_TOKEN=your_new_token_with_dns_permissions
```

Or in Windows PowerShell:
```powershell
$env:CLOUDFLARE_API_TOKEN="your_new_token_with_dns_permissions"
```

## Usage

### Basic Deployment

```bash
cd project
node scripts/auto-deploy.mjs nairobi-plumbing-solutions wazibiz.co.ke
```

### What the Script Does

1. **Build** - Builds your Astro project
2. **Check Project** - Verifies or creates Cloudflare Pages project
3. **Deploy** - Uploads files to Cloudflare Pages
4. **Configure DNS** - Automatically creates/updates CNAME record
5. **Add Domain** - Adds custom domain to Pages project
6. **Verify** - Checks domain status

### DNS Configuration

The script automatically:
- Finds the Zone ID for your domain
- Checks for existing CNAME records
- Creates or updates CNAME: `wazibiz.co.ke` → `nairobi-plumbing-solutions.pages.dev`
- Enables Cloudflare proxy (orange cloud)
- Adds comments for tracking

## Testing

### Test API Token Permissions

```bash
curl "https://api.cloudflare.com/client/v4/user/tokens/verify" \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

Expected response: `{"success": true, "result": {"status": "active"}}`

### Test Zone Access

```bash
curl "https://api.cloudflare.com/client/v4/zones?name=wazibiz.co.ke" \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

Expected response: Zone information with ID

### Test DNS Record Listing

```bash
curl "https://api.cloudflare.com/client/v4/zones/YOUR_ZONE_ID/dns_records?type=CNAME" \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

## Troubleshooting

### "Zone not found"
- Verify domain is added to Cloudflare
- Check API token has access to the zone

### "Insufficient permissions"
- API token needs "Zone - DNS - Edit" permission
- Token must include the specific zone

### "CNAME conflict"
- Check for existing A/AAAA records with same name
- Delete conflicting records before deploying

### Domain status: "pending"
- Wait 5-15 minutes for internal propagation
- Verify DNS nameservers point to Cloudflare
- Check CNAME is configured correctly

### Rate limiting
- Script automatically retries with exponential backoff
- Default: 3 retries with 1s, 2s, 4s delays

## DNS Propagation Timeline

- **Cloudflare internal**: ~5 minutes
- **Global DNS**: 24-48 hours (usually faster)
- **SSL certificate**: ~15 minutes

## Verification Commands

### Check DNS Resolution
```bash
dig wazibiz.co.ke CNAME +short
nslookup wazibiz.co.ke
```

### Check SSL Certificate
```bash
curl -Iv https://wazibiz.co.ke 2>&1 | grep -i ssl
```

### Check from Multiple Locations
Visit: https://www.whatsmydns.net/

## Manual DNS Setup (If Needed)

If automation fails, manually create CNAME:

1. Go to: https://dash.cloudflare.com
2. Select: wazibiz.co.ke
3. Go to: DNS → Records
4. Add record:
   - Type: CNAME
   - Name: wazibiz.co.ke (or @)
   - Target: nairobi-plumbing-solutions.pages.dev
   - Proxy status: Proxied (orange cloud)
   - TTL: Auto

## Environment Variables

### Required
```bash
CLOUDFLARE_API_TOKEN=your_token_here
CLOUDFLARE_ACCOUNT_ID=c1c0f6b100d55a09ce6a7a3121a19224
```

### Optional (defaults provided)
```bash
# Defaults in script:
API_TOKEN=axQF1vyzH1zV26O2uO3hR_YZnVTBkcNqSu9UCGyq
ACCOUNT_ID=c1c0f6b100d55a09ce6a7a3121a19224
```

## Package.json Scripts

Add these to your `package.json`:

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "deploy": "npx wrangler pages deploy dist --commit-dirty=true",
    "deploy:auto": "node scripts/auto-deploy.mjs nairobi-plumbing-solutions wazibiz.co.ke"
  }
}
```

Then use:
```bash
npm run deploy:auto
```

## Full Deployment Example

```bash
# Set environment variables
export CLOUDFLARE_API_TOKEN=your_token_here
export CLOUDFLARE_ACCOUNT_ID=c1c0f6b100d55a09ce6a7a3121a19224

# Navigate to project
cd project

# Build and deploy
npm run build
node scripts/auto-deploy.mjs nairobi-plumbing-solutions wazibiz.co.ke
```

## Script Output Explanation

The script provides color-coded output:

- **Green** ✓: Success
- **Yellow** ⚠: Warning or pending status
- **Red** ✗: Error
- **Cyan**: Information
- **Blue**: Section headers

## Next Steps

1. ✅ Create API token with DNS permissions
2. ✅ Update environment variables
3. ✅ Run the deployment script
4. ✅ Wait 5-15 minutes for DNS propagation
5. ✅ Verify at https://wazibiz.co.ke
6. ✅ Check domain status in Cloudflare dashboard

## Support

- **Full Documentation**: `CLOUDFLARE_DNS_API_RESEARCH.md`
- **API Docs**: https://developers.cloudflare.com/api/
- **Pages Docs**: https://developers.cloudflare.com/pages/
- **Dashboard**: https://dash.cloudflare.com/

## Security Notes

- ⚠️ Never commit API tokens to git
- ⚠️ Rotate tokens regularly
- ⚠️ Use specific zone permissions instead of account-wide
- ⚠️ Set token TTL appropriately
- ⚠️ Monitor API usage for anomalies

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| DNS not propagating | Wait 5-15 minutes, check nameservers |
| SSL not issued | Wait 15-30 minutes, verify CNAME |
| 404 errors | Check domain is active in Cloudflare |
| Mixed content | Update all URLs to HTTPS |
| Certificate errors | Wait for SSL, check CNAME points correctly |

## Advanced Usage

### Deploy Multiple Domains

```bash
node scripts/auto-deploy.mjs project1 domain1.example.com
node scripts/auto-deploy.mjs project2 domain2.example.com
node scripts/auto-deploy.mjs project3 domain3.example.com
```

### Batch Deployment Script

Create `deploy-all.sh`:

```bash
#!/bin/bash
export CLOUDFLARE_API_TOKEN=your_token
export CLOUDFLARE_ACCOUNT_ID=your_account_id

declare -a projects=(
  "project1:domain1.example.com"
  "project2:domain2.example.com"
  "project3:domain3.example.com"
)

for project in "${projects[@]}"; do
  IFS=':' read -ra ADDR <<< "$project"
  node scripts/auto-deploy.mjs "${ADDR[0]}" "${ADDR[1]}"
done
```

## Monitoring

### Check Deployment Status

```bash
# List Pages projects
curl "https://api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/pages/projects" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get latest deployment
curl "https://api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/pages/projects/PROJECT_NAME/deployments" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Monitor DNS Changes

```bash
# Watch DNS records
watch -n 5 'curl -s "https://api.cloudflare.com/client/v4/zones/YOUR_ZONE_ID/dns_records?type=CNAME" \
  -H "Authorization: Bearer YOUR_TOKEN" | jq'
```
