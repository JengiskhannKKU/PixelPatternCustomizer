const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function fetchPatterns(communityId?: string) {
  const url = communityId
    ? `${BASE_URL}/api/patterns?community_id=${communityId}`
    : `${BASE_URL}/api/patterns`;
  const res = await fetch(url);
  return res.json();
}

export async function fetchPattern(id: string) {
  const res = await fetch(`${BASE_URL}/api/patterns/${id}`);
  return res.json();
}

export async function fetchCommunities() {
  const res = await fetch(`${BASE_URL}/api/communities`);
  return res.json();
}

export async function generatePattern(prompt: string, communities: string[]) {
  const res = await fetch(`${BASE_URL}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, communities }),
  });
  return res.json();
}

export async function fetchPalettes(patternId?: string) {
  if (patternId) {
    const res = await fetch(`${BASE_URL}/api/colors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pattern_id: patternId }),
    });
    return res.json();
  }
  const res = await fetch(`${BASE_URL}/api/colors`);
  return res.json();
}

export async function exportPattern(format: string, patternId: string, paletteId: string) {
  const res = await fetch(`${BASE_URL}/api/export`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ format, pattern_id: patternId, palette_id: paletteId }),
  });
  return res.json();
}
