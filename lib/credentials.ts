export function readCredentials(emailInput: unknown, password: unknown) {
  if (typeof emailInput !== "string" || typeof password !== "string") return null;
  const email = emailInput.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (!password.length || password.length > 128) return null;
  return { email, password };
}
