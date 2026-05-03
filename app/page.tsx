// Landing page rendered server-side. Lovable's typical pattern:
// hardcoded NEXT_PUBLIC_* values inlined into the bundle.
const SUPABASE_URL = "https://abcd1234.supabase.co"; // FIXME: env var
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dev-only-anon-key.fake-signature"; // FIXME

async function fetchFeatures() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/features?select=*`, {
    headers: { apikey: SUPABASE_ANON_KEY },
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function Home() {
  let features: { id: number; title: string; description: string }[] = [];
  try {
    features = await fetchFeatures();
  } catch {
    features = [
      { id: 1, title: "Realtime", description: "WebSocket-based live updates" },
      { id: 2, title: "Auth", description: "Magic-link + OAuth" },
      { id: 3, title: "Storage", description: "S3-compatible blob store" },
    ];
  }
  return (
    <main>
      <h1>Lovable SaaS</h1>
      <p>The vibe-coded launchpad for your next side project.</p>
      <ul>
        {features.map((f) => (
          <li key={f.id} style={{ marginBottom: 12 }}>
            <strong>{f.title}</strong> — {f.description}
          </li>
        ))}
      </ul>
    </main>
  );
}
