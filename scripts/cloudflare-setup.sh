#!/usr/bin/env bash
# Cloudflare setup for bulkreviewer.com (Vercel origin).
# Requires either:
#   - Bearer token with: Zone > DNS Edit, Zone > Cache Rules Edit,
#     Zone > Zone Settings Edit, Zone > Firewall Services Edit (rate limiting)
#   - Global API key + email
# Usage: CLOUDFLARE_API_TOKEN=xxx ./scripts/cloudflare-setup.sh
#        or CLOUDFLARE_GLOBAL_API_KEY=xxx CLOUDFLARE_EMAIL=xxx ./scripts/cloudflare-setup.sh
set -euo pipefail

ZONE="${CLOUDFLARE_ZONE_ID:-e223a1720522cbede967b25c33a89d8f}"
API="https://api.cloudflare.com/client/v4/zones/$ZONE"

if [ -n "${CLOUDFLARE_GLOBAL_API_KEY:-}" ]; then
  EMAIL="${CLOUDFLARE_EMAIL:?Set CLOUDFLARE_EMAIL with global key}"
  KEY="$CLOUDFLARE_GLOBAL_API_KEY"
  AUTH=(-H "X-Auth-Email: $EMAIL" -H "X-Auth-Key: $KEY" -H "Content-Type: application/json")
else
  TOKEN="${CLOUDFLARE_API_TOKEN:?Set CLOUDFLARE_API_TOKEN or CLOUDFLARE_GLOBAL_API_KEY}"
  AUTH=(-H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json")
fi

cf() {
  local output
  output=$(curl -s "$@")
  echo "$output" | python3 -c "import json,sys;d=json.load(sys.stdin);print('OK' if d.get('success') else 'FAIL', d.get('errors') or '')"
}

echo "== DNS records (Vercel, proxy ON for CDN) =="
# Delete all A/AAAA/CNAME records for @, www, and hq (preserve TXT)
for name in "@" "www" "hq"; do
  existing=$(curl -s "$API/dns_records?name=$name.bulkreviewer.com" "${AUTH[@]}" | python3 -c "import json,sys;d=json.load(sys.stdin);print(' '.join([r['id'] for r in d.get('result',[]) if r['type'] in ['A','AAAA','CNAME']]))")
  if [ -n "$existing" ]; then
    for id in $existing; do
      curl -s -X DELETE "$API/dns_records/$id" "${AUTH[@]}" > /dev/null
    done
  fi
done
# Add CNAMEs with proxy ON for Cloudflare CDN
for name in "@" "www" "hq"; do
  cf -X POST "$API/dns_records" "${AUTH[@]}" -d "{\"type\":\"CNAME\",\"name\":\"$name\",\"content\":\"7adc65f49c034478.vercel-dns-017.com\",\"proxied\":true,\"ttl\":1}"
done

echo "== Zone settings =="
for kv in "ssl=strict" "always_use_https=on" "automatic_https_rewrites=on" \
          "min_tls_version=1.2" "tls_1_3=on" "security_level=medium" \
          "browser_check=on" "development_mode=off" "always_online=on" \
          "brotli=on" "rocket_loader=on" "http3=on" "0rtt=on"; do
  k="${kv%%=*}"; v="${kv#*=}"
  cf -X PATCH "$API/settings/$k" "${AUTH[@]}" -d "{\"value\":\"$v\"}"
done

echo "== Cache rules: cache public pages at edge =="
cf -X PUT "$API/rulesets/phases/http_request_cache_settings/entrypoint" "${AUTH[@]}" -d '{
  "rules": [
    {
      "action": "set_cache_settings",
      "expression": "(http.host eq \"bulkreviewer.com\" or http.host eq \"www.bulkreviewer.com\") and not (http.request.uri.path eq \"/api\" or http.request.uri.path eq \"/account\" or starts_with(http.request.uri.path, \"/api/\") or starts_with(http.request.uri.path, \"/account/\") or starts_with(http.request.uri.path, \"/track/\"))",
      "description": "cache public pages at edge",
      "enabled": true,
      "action_parameters": {"cache": true, "edge_ttl": {"mode": "respect_origin"}}
    },
    {
      "action": "set_cache_settings",
      "expression": "http.request.uri.path eq \"/api\" or http.request.uri.path eq \"/account\" or starts_with(http.request.uri.path, \"/api/\") or starts_with(http.request.uri.path, \"/account/\") or starts_with(http.request.uri.path, \"/track/\")",
      "description": "bypass dynamic app routes",
      "enabled": true,
      "action_parameters": {"cache": false}
    },
    {
      "action": "set_cache_settings",
      "expression": "http.host eq \"assets.bulkreviewer.com\"",
      "description": "cache R2 static assets at edge",
      "enabled": true,
      "action_parameters": {"cache": true, "edge_ttl": {"mode": "respect_origin"}}
    }
  ]
}'

echo "== Rate limiting: 100 req / 10s per IP on /api/* =="
cf -X PUT "$API/rulesets/phases/http_ratelimit/entrypoint" "${AUTH[@]}" -d '{
  "rules": [
    {
      "action": "block",
      "expression": "http.request.uri.path eq \"/api\" or starts_with(http.request.uri.path, \"/api/\")",
      "description": "rate limit API endpoints",
      "enabled": true,
      "ratelimit": {
        "characteristics": ["cf.colo.id", "ip.src"],
        "period": 10,
        "requests_per_period": 100,
        "mitigation_timeout": 10
      }
    }
  ]
}'

echo "Done. Verify DNS propagation, then Vercel domain status should turn green."
