const CONTACT_EMAIL = process.env.ADMIN_EMAIL || "security@bulkreviewer.com";

// RFC 9116 security.txt — refresh yearly; update Expires if this file changes.
const EXPIRES = "2028-01-01T00:00:00.000Z";

export function GET() {
  const body = [
    "Contact: mailto:" + CONTACT_EMAIL,
    "Expires: " + EXPIRES,
    "Preferred-Languages: en",
    "Canonical: " + (process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com") + "/.well-known/security.txt",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
