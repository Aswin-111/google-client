export async function apiGet(path, opts = {}) {
  const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7000";
  const res = await fetch(`${base}${path}`, { cache: "no-store", ...opts });
  if (!res.ok) throw new Error(`GET ${path} ${res.status}`);
  return res.json();
}
export async function apiPost(path, body, opts = {}) {
  const base = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:7000";
  const res = await fetch(`${base}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
    body: JSON.stringify(body || {})
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`POST ${path} ${res.status} ${text}`);
  }
  return res.json();
}
