function isBlank(value) {
  return typeof value !== "string" || value.trim().length === 0;
}

export function getCriticalEnv(name, { developmentFallback } = {}) {
  const value = process.env[name];

  if (!isBlank(value)) {
    return value.trim();
  }

  if (process.env.NODE_ENV !== "production" && developmentFallback !== undefined) {
    return developmentFallback;
  }

  throw new Error(`Missing required environment variable: ${name}`);
}