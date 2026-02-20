# Cloudflare DNS API Research & Implementation Guide

## Overview

Complete research on Cloudflare DNS API for automated custom domain setup in Cloudflare Pages projects.

## Current Configuration

- **API Token**: `axQF1vyzH1zV26O2uO3hR_YZnVTBkcNqSu9UCGyq` (Edit Cloudflare Pages permission)
- **Account ID**: `c1c0f6b100d55a09ce6a7a3121a19224`
- **Domain**: `wazibiz.co.ke` (already hosted on Cloudflare DNS)
- **Pages Project**: `nairobi-plumbing-solutions.pages.dev`

## 1. Cloudflare DNS API Endpoints

### Get Zone ID

**Endpoint**: `GET /zones`

**Query Parameters**:
- `name`: Domain name (e.g., `wazibiz.co.ke`)
- `account.id`: Filter by account ID

**Response**:
```json
{
  "success": true,
  "result": [
    {
      "id": "ZONE_ID",
      "name": "wazibiz.co.ke",
      "status": "active",
      "account": {
        "id": "c1c0f6b100d55a09ce6a7a3121a19224"
      }
    }
  ]
}
```

### List DNS Records

**Endpoint**: `GET /zones/{zone_id}/dns_records`

**Query Parameters**:
- `type`: Filter by record type (`CNAME`, `A`, `AAAA`, etc.)
- `name`: Filter by record name
- `content`: Filter by record content

**Response**:
```json
{
  "success": true,
  "result": [
    {
      "id": "DNS_RECORD_ID",
      "type": "CNAME",
      "name": "wazibiz.co.ke",
      "content": "nairobi-plumbing-solutions.pages.dev",
      "ttl": 3600,
      "proxied": true,
      "created_on": "2024-01-01T00:00:00.000000Z",
      "modified_on": "2024-01-01T00:00:00.000000Z"
    }
  ],
  "result_info": {
    "count": 1,
    "total_count": 1
  }
}
```

### Create DNS Record

**Endpoint**: `POST /zones/{zone_id}/dns_records`

**Request Body** (CNAME):
```json
{
  "type": "CNAME",
  "name": "wazibiz.co.ke",
  "content": "nairobi-plumbing-solutions.pages.dev",
  "ttl": 3600,
  "proxied": true,
  "comment": "Cloudflare Pages project - auto-created"
}
```

**Response**:
```json
{
  "success": true,
  "result": {
    "id": "DNS_RECORD_ID",
    "type": "CNAME",
    "name": "wazibiz.co.ke",
    "content": "nairobi-plumbing-solutions.pages.dev",
    "ttl": 3600,
    "proxied": true,
    "created_on": "2024-01-01T00:00:00.000000Z",
    "modified_on": "2024-01-01T00:00:00.000000Z"
  }
}
```

### Update DNS Record

**Endpoint**: `PUT /zones/{zone_id}/dns_records/{dns_record_id}`

**Request Body** (Overwrite):
```json
{
  "type": "CNAME",
  "name": "wazibiz.co.ke",
  "content": "nairobi-plumbing-solutions.pages.dev",
  "ttl": 3600,
  "proxied": true
}
```

**Note**: PUT replaces all fields. Use PATCH for partial updates.

### Delete DNS Record

**Endpoint**: `DELETE /zones/{zone_id}/dns_records/{dns_record_id}`

**Response**:
```json
{
  "success": true,
  "result": {
    "id": "DNS_RECORD_ID"
  }
}
```

## 2. API Token Permissions

### Current Token Issues

The current API token (`axQF1vyzH1zV26O2uO3hR_YZnVTBkcNqSu9UCGyq`) only has:
- **Account - Cloudflare Pages - Edit**

### Required Permissions for DNS Operations

To automate DNS record management, the token needs:

1. **Zone - DNS - Edit** (Recommended)
   - Grants full CRUD access to DNS records for specified zones
   - Allows creating, updating, deleting DNS records

2. **Account - DNS - Edit** (Alternative)
   - Grants DNS access to all zones in the account
   - Less restrictive, more permissions

### Recommended Token Permissions

For custom domain automation, use these permissions:

```
Zone - DNS - Edit
  - Include specific zones: wazibiz.co.ke
  - OR: All zones

Zone - Cloudflare Pages - Edit
  - Include specific zones: wazibiz.co.ke
  - OR: All zones
```

### Creating New Token

1. Go to: https://dash.cloudflare.com/profile/api-tokens
2. Click **Create Token**
3. Use **Edit zone DNS** template or create custom
4. Add permissions:
   - Zone - DNS - Edit
   - Zone - Cloudflare Pages - Edit
5. Include specific zone: `wazibiz.co.ke`
6. Set TTL as needed
7. Create and copy token

## 3. Example API Calls (cURL)

### Get Zone ID for wazibiz.co.ke

```bash
curl https://api.cloudflare.com/client/v4/zones \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -G \
  -d "name=wazibiz.co.ke"
```

### List All DNS Records for Zone

```bash
curl https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

### List CNAME Records Only

```bash
curl https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -G \
  -d "type=CNAME"
```

### Create CNAME Record

```bash
curl https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -X POST \
  -d '{
    "type": "CNAME",
    "name": "wazibiz.co.ke",
    "content": "nairobi-plumbing-solutions.pages.dev",
    "ttl": 3600,
    "proxied": true,
    "comment": "Cloudflare Pages project - auto-created"
  }'
```

### Update Existing CNAME Record

```bash
curl https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records/$DNS_RECORD_ID \
  -H "Authorization: Bearer YOUR_API_TOKEN" \
  -H "Content-Type: application/json" \
  -X PUT \
  -d '{
    "type": "CNAME",
    "name": "wazibiz.co.ke",
    "content": "nairobi-plumbing-solutions.pages.dev",
    "ttl": 3600,
    "proxied": true
  }'
```

### Verify CNAME Record

```bash
curl https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records/$DNS_RECORD_ID \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

## 4. Integration with Auto-Deploy Script

### Workflow

1. **Build Project** - Build the static site
2. **Create/Check Pages Project** - Verify or create project
3. **Deploy to Cloudflare Pages** - Upload files
4. **Get Zone ID** - Find zone for domain
5. **Check Existing DNS Records** - List CNAME records
6. **Create/Update CNAME** - Add or modify DNS record
7. **Add Custom Domain to Pages** - Register domain with project
8. **Verify Setup** - Check DNS status

### DNS Record Creation Strategy

```javascript
async function createOrUpdateDNSRecord(zoneId, domain, projectName) {
  const target = `${projectName}.pages.dev`;
  
  // Check if CNAME already exists
  const existingRecords = await listDNSRecords(zoneId, 'CNAME', domain);
  const existingRecord = existingRecords.find(r => r.name === domain);
  
  if (existingRecord) {
    // Update existing record
    if (existingRecord.content !== target) {
      log('yellow', `Updating existing CNAME record`);
      await updateDNSRecord(zoneId, existingRecord.id, {
        type: 'CNAME',
        name: domain,
        content: target,
        ttl: 3600,
        proxied: true
      });
    } else {
      log('green', `CNAME record already correct`);
    }
  } else {
    // Create new record
    log('cyan', `Creating new CNAME record`);
    await createDNSRecord(zoneId, {
      type: 'CNAME',
      name: domain,
      content: target,
      ttl: 3600,
      proxied: true,
      comment: `Cloudflare Pages project: ${projectName}`
    });
  }
}
```

## 5. Error Handling

### Common API Errors

| Error Code | Description | Solution |
|-----------|-------------|-----------|
| 1000 | Invalid API token | Verify token has correct permissions |
| 6003 | Zone not found | Verify domain is on Cloudflare |
| 81044 | CNAME conflict | A/AAAA record with same name exists |
| 81053 | Invalid DNS record | Check record format and values |
| 9209 | Rate limit exceeded | Implement retry with exponential backoff |

### Retry Logic

```javascript
async function retryWithBackoff(fn, maxRetries = 3, delay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      
      if (error.statusCode === 429) {
        const backoff = delay * Math.pow(2, i);
        log('yellow', `Rate limited, retrying in ${backoff}ms...`);
        await sleep(backoff);
      } else if (error.statusCode >= 500) {
        await sleep(delay * Math.pow(2, i));
      } else {
        throw error;
      }
    }
  }
}
```

## 6. DNS Propagation

### Typical Propagation Times

- **Cloudflare internal**: ~5 minutes
- **Global DNS**: 24-48 hours (usually faster)
- **SSL certificate**: ~15 minutes for Let's Encrypt

### Checking DNS Status

Use the Pages API to check domain status:

```javascript
async function checkDomainStatus(projectName, domain) {
  const result = await makeRequest(
    'GET',
    `/accounts/${ACCOUNT_ID}/pages/projects/${projectName}/domains`
  );
  
  const domainData = result.result.find(d => d.name === domain);
  return domainData?.status || 'not_found';
}
```

Possible statuses:
- `active` - Domain is live and verified
- `pending` - DNS configuration needed
- `initializing` - Setting up SSL
- `disabled` - Domain disabled
- `moved` - Domain moved to another project

## 7. Complete Code Example

### Main DNS Management Function

```javascript
async function manageDNSRecord(domain, projectName) {
  try {
    // Get Zone ID
    const zoneId = await getZoneId(domain);
    log('green', `Zone ID: ${zoneId}`);
    
    // Create or update CNAME record
    await createOrUpdateDNSRecord(zoneId, domain, projectName);
    log('green', `✓ DNS record configured successfully`);
    
    // Add custom domain to Pages project
    await addCustomDomain(projectName, domain);
    
    // Check domain status
    const status = await checkDomainStatus(projectName, domain);
    log('cyan', `Domain status: ${status}`);
    
    return true;
  } catch (error) {
    log('red', `✗ DNS management failed:`, error.message);
    return false;
  }
}
```

## 8. Testing

### Test DNS Record Creation

```bash
# Test with curl
curl -X POST https://api.cloudflare.com/client/v4/zones/$ZONE_ID/dns_records \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "CNAME",
    "name": "test.wazibiz.co.ke",
    "content": "nairobi-plumbing-solutions.pages.dev",
    "ttl": 300,
    "proxied": false
  }'
```

### Verify DNS Resolution

```bash
# Check DNS propagation
dig test.wazibiz.co.ke CNAME +short
nslookup test.wazibiz.co.ke

# Check from multiple locations
https://www.whatsmydns.net/
```

## 9. Best Practices

1. **Use specific zone permissions** instead of account-wide
2. **Set reasonable TTL** (3600s default, 1 for auto)
3. **Enable proxy** (proxied: true) for Cloudflare benefits
4. **Add comments** to track record origins
5. **Implement retry logic** for rate limiting
6. **Verify before creating** to avoid duplicates
7. **Monitor DNS status** after creation
8. **Use tags** for organization (optional)

## 10. Security Considerations

1. **Never commit API tokens** to version control
2. **Use environment variables** for sensitive data
3. **Rotate tokens regularly**
4. **Limit token scope** to minimum required permissions
5. **Set token TTL** appropriately
6. **Use IP filtering** if possible
7. **Monitor API usage** for anomalies

## 11. Troubleshooting

### Issue: "Zone not found"

**Solution**: 
- Verify domain is added to Cloudflare
- Check API token has access to the zone
- Verify correct account ID

### Issue: "CNAME conflict"

**Solution**:
- Check for existing A/AAAA records with same name
- Delete conflicting records before creating CNAME
- Or use a subdomain instead

### Issue: "DNS record pending"

**Solution**:
- Wait 5-15 minutes for internal propagation
- Check DNS is pointing to correct nameservers
- Verify no conflicting records exist

### Issue: "SSL certificate error"

**Solution**:
- Wait 15-30 minutes for certificate issuance
- Check CNAME is correctly configured
- Ensure domain is active on Cloudflare

## 12. References

- [Cloudflare DNS API Documentation](https://developers.cloudflare.com/api/resources/dns/)
- [Cloudflare Zones API](https://developers.cloudflare.com/api/resources/zones/)
- [API Token Permissions](https://developers.cloudflare.com/fundamentals/api/reference/permissions/)
- [Cloudflare Pages Custom Domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Create API Tokens](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)
