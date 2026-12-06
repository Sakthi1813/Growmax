import { REVIEWS_CONFIG } from '../data/reviewsConfig';

const STORAGE_KEY = 'growmax_real_reviews_v1';

const cleanBaseUrl = () =>
  (REVIEWS_CONFIG.FIREBASE_DB_URL || '').trim().replace(/\/+$/, '');

export const isCloudReviewsEnabled = () => Boolean(cleanBaseUrl());

export function loadLocalReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalReviews(reviews) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota / private mode issues
  }
}

function normalizeAndSort(list) {
  const seen = new Set();
  const deduped = [];
  for (const item of list) {
    if (!item || !item.name || !item.quote) continue;
    const key = item.id || `${item.name}-${item.createdAt || item.quote}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(item);
  }
  return deduped.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}

export async function fetchReviews() {
  const local = loadLocalReviews();
  const baseUrl = cleanBaseUrl();

  if (!baseUrl) {
    return normalizeAndSort(local);
  }

  try {
    const res = await fetch(`${baseUrl}/reviews.json`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const remoteList = data && typeof data === 'object'
      ? Object.entries(data).map(([firebaseKey, val]) => ({
          id: val?.id || firebaseKey,
          ...val,
        }))
      : [];

    const merged = normalizeAndSort([...remoteList, ...local]);
    saveLocalReviews(merged);
    return merged;
  } catch (err) {
    console.warn('Could not fetch cloud reviews, using local cache:', err);
    return normalizeAndSort(local);
  }
}

export async function addReview(input) {
  const newReview = {
    id: `rev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    role: input.role?.trim() || '',
    institution: input.institution?.trim() || '',
    tag: input.tag?.trim() || 'MD Simulation',
    rating: Math.min(5, Math.max(1, Number(input.rating) || 5)),
    quote: input.quote.trim(),
    createdAt: Date.now(),
  };

  const baseUrl = cleanBaseUrl();
  if (baseUrl) {
    const res = await fetch(`${baseUrl}/reviews.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReview),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Firebase write failed (${res.status}): ${errText || 'Check Realtime Database Rules'}`);
    }
  }

  const updatedLocal = normalizeAndSort([newReview, ...loadLocalReviews()]);
  saveLocalReviews(updatedLocal);

  return { review: newReview, allReviews: updatedLocal };
}
