export function getDataProviderName() {
  const configured = String(process.env.DATA_PROVIDER || "").toLowerCase();
  if (configured === "supabase" || configured === "dummyjson") {
    return configured;
  }

  // Development defaults to the public demo API. A production deployment must
  // explicitly use Supabase, otherwise its API routes return a clear setup error.
  return process.env.NODE_ENV === "production" ? "supabase" : "dummyjson";
}

export function isDemoProvider(provider) {
  return provider === "dummyjson";
}
