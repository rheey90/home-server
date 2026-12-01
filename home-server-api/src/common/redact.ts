const SENSITIVE = new Set([
  'password',
  'token',
  'access_token',
  'refreshToken',
  'authorization',
  'secret',
  'cardNumber',
  'currentPassword',
  'newPassword'
]);

export const redact = (value: unknown, depth = 0): unknown => {
  if (value === null || typeof value !== 'object' || depth > 4) return value;
  if (Array.isArray(value))
    return value.slice(0, 20).map((v) => redact(v, depth + 1));
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([k, v]) =>
      SENSITIVE.has(k) ? [k, '[REDACTED]'] : [k, redact(v, depth + 1)]
    )
  );
};
