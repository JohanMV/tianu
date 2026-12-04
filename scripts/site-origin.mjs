// Vercel system variables are hostnames without a scheme. SITE_URL is a full origin.
export function resolveSiteOrigin(env = process.env) {
  for (const key of ['SITE_URL', 'VITE_VERCEL_PROJECT_PRODUCTION_URL', 'VERCEL_PROJECT_PRODUCTION_URL']) {
    const value = env[key]?.trim();
    if (!value) continue;
    const candidate = key === 'SITE_URL' ? value : `https://${value}`;
    if (/^https:\/\/[^/?#\\\s]+\/?$/i.test(candidate)) {
      const parsed = URL.parse(candidate);
      if (parsed?.hostname && !parsed.username && !parsed.password && !candidate.includes('@')) return parsed.origin;
    }
    throw new Error(`Invalid ${key}: expected ${key === 'SITE_URL' ? 'an HTTPS origin' : 'a hostname without a scheme'} and no path, credentials, query, or fragment.`);
  }
  return null;
}
