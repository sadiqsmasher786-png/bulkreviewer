#!/usr/bin/env bash
# Cloudflare setup for bulkreviewer.com (Vercel origin).
# Requires a token with: Zone > DNS Edit, Zone > Cache Rules Edit,
# Zone > Zone Settings Edit, Zone > Firewall Services Edit (rate limiting).
# Usage: CLOUDFLARE_API_TOKEN=xxx ./scripts/cloudflare-setup.sh
set -euo pipefail

TOKEN="${CLOUDFLARE_API_TOKEN:?Set CLOUDFLARE_API_TOKEN}"
ZONE="${CLOUDFLARE_ZONE_ID:-e223a1720522cbede967b25c33a89d8f}"
API="https://api.cloudflare.com/client/v4/zones/$ZONE"
AUTH=(-H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json")

cf() { curl -sf "$@" | python3 -c "import json,sys;d=json.load(sys.stdin);print('OK' if d.get('success') else 'FAIL', d.get('errors') or '')"; }

echo "== DNS records (Vercel, DNS-only / proxy OFF) =="
for name in "@" "www"; do
  cf -X POST "$API/dns_records" "${AUTH[@]}" -d "{\"type\":\"CNAME\",\"name\":\"$name\",\"content\":\"7adc65f49c034478.vercel-dns-017.com\",\"proxied\":false,\"ttl\":1}"
done

echo "== Zone settings =="
for kv in "ssl=strict" "always_use_https=on" "automatic_https_rewrites=on" \
          "min_tls_version=1.2" "tls_1_3=on" "security_level=medium" \
          "browser_check=on" "development_mode=off"; do
  k="${kv%%=*}"; v="${kv#*=}"
  cf -X PATCH "$API/settings/$k" "${AUTH[@]}" -d "{\"value\":\"$v\"}"
done

echo "== Cache rules: cache public pages at edge =="
cf -X PUT "$API/rulesets/phases/http_request_cache_settings/entrypoint" "${AUTH[@]}" -d '{
  "rules": [
    {
      "action": "set_cache_settings",
      "expression": "(http.host eq \"bulkreviewer.com\" or http.host eq \"www.bulkreviewer.com\") and not http.request.uri.path matches \"^/(api|admin|account)/\"",
      "description": "cache public pages at edge",
      "enabled": true,
      "action_parameters": {"cache": true, "edge_ttl": {"mode": "respect_origin"}}
    },
    {
      "action": "set_cache_settings",
      "expression": "http.request.uri.path matches \"^/(api|admin|account)/\"",
      "description": "bypass dynamic app routes",
      "enabled": true,
      "action_parameters": {"cache": false}
    }
  ]
}'

echo "== Rate limiting: 100 req / 10s per IP on /api/* =="
cf -X PUT "$API/rulesets/phases/http_ratelimit/entrypoint" "${AUTH[@]}" -d '{
  "rules": [
    {
      "action": "block",
      "expression": "http.request.uri.path matches \"^/api/\"",
      "description": "rate limit API endpoints",
      "enabled": true,
      "ratelimit": {
        "characteristics": ["ip.src"],
        "period": 10,
        "requests_per_period": 100,
        "mitigation_timeout": 60
      }
    }
  ]
}'

echo "Done. Verify DNS propagation, then Vercel domain status should turn green."
