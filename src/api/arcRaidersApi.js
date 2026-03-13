const BASE_URL = "/api/arc-raiders";

// Simple in-memory cache to avoid hammering the API
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache(url) {
  const cached = cache.get(url);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error ${res.status}: ${res.statusText}`);
  const data = await res.json();
  cache.set(url, { data, timestamp: Date.now() });
  return data;
}

export async function fetchItems({
  page = 1,
  limit = 24,
  search = "",
  type = "",
  rarity = "",
} = {}) {
  const params = new URLSearchParams({ page, limit });
  if (search) params.set("search", search);
  if (type) params.set("item_type", type);
  if (rarity) params.set("rarity", rarity);
  return fetchWithCache(`${BASE_URL}/items?${params}`);
}

export async function fetchItemById(id) {
  return fetchWithCache(
    `${BASE_URL}/items?search=${encodeURIComponent(id)}&limit=1`,
  );
}

export async function fetchQuests({
  page = 1,
  limit = 24,
  search = "",
  trader = "",
} = {}) {
  const params = new URLSearchParams({ page, limit });
  if (search) params.set("search", search);
  if (trader) params.set("trader", trader);
  return fetchWithCache(`${BASE_URL}/quests?${params}`);
}

export async function fetchArcs({ page = 1, limit = 24, search = "" } = {}) {
  const params = new URLSearchParams({ page, limit });
  if (search) params.set("search", search);
  return fetchWithCache(`${BASE_URL}/arcs?${params}`);
}

export async function fetchTraders() {
  return fetchWithCache(`${BASE_URL}/traders`);
}

export async function fetchEventsSchedule() {
  return fetchWithCache(`${BASE_URL}/events-schedule`);
}
