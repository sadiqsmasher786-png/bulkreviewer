type SiteverifyResponse = {
  success?: boolean;
  "error-codes"?: string[];
};

export function isTurnstileEnabled(): boolean {
  if (process.env.NEXT_PUBLIC_DISABLE_TURNSTILE === "true") return false;
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<boolean> {
  if (!isTurnstileEnabled()) return true;
  if (!token) return false;

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;

  const formData = new URLSearchParams();
  formData.append("secret", secret);
  formData.append("response", token);
  if (remoteIp) formData.append("remoteip", remoteIp);

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formData,
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) return false;
    const data = (await res.json()) as SiteverifyResponse;
    return Boolean(data.success);
  } catch {
    return false;
  }
}
