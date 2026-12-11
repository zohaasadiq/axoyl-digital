export const ADMIN_SESSION_COOKIE = "admin_session";

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function computeSessionToken(password: string): Promise<string> {
  return sha256Hex(`axoyl-admin-session:${password}`);
}

export async function isValidSessionToken(token: string | undefined | null): Promise<boolean> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !token) return false;
  const expected = await computeSessionToken(password);
  return token === expected;
}
