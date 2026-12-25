/**
 * Persistent Profile Storage & Validation Utilities
 * ------------------------------------------------------------------
 * Uses IndexedDB to persistently store profile metadata AND binary
 * uploads (profile photo & resume PDF) directly in the browser across
 * reloads and sessions, without hitting localStorage's 5 MB string limit.
 *
 * Includes a localStorage fallback for text metadata if IndexedDB is
 * unavailable in restricted browser contexts.
 *
 * Note: To upgrade to cloud persistence later (Supabase Storage), swap
 * `loadStoredProfile`, `persistProfile`, and `clearStoredProfile` with
 * Supabase client calls using ONLY public anon keys from `import.meta.env`.
 */

const DB_NAME = 'vishnu_portfolio_db';
const DB_VERSION = 1;
const STORE_NAME = 'profile_store';
const PROFILE_KEY = 'profile_data_v1';
const META_FALLBACK_KEY = 'vishnu_portfolio_profile_meta_v1';

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const ALLOWED_IMAGE_EXTS = ['.jpg', '.jpeg', '.png', '.webp'];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB.'));
  });
}

export async function loadStoredProfile() {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(PROFILE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch {
    // Fallback to localStorage text metadata if IndexedDB is blocked
    try {
      const raw = window.localStorage.getItem(META_FALLBACK_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
}

export async function persistProfile(record) {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record, PROFILE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
    return { ok: true, backend: 'indexeddb' };
  } catch (error) {
    // Persist non-binary metadata as fallback
    try {
      const metaOnly = {
        ...record,
        profileImageBlob: null,
        resumeBlob: null,
      };
      window.localStorage.setItem(META_FALLBACK_KEY, JSON.stringify(metaOnly));
      return {
        ok: true,
        backend: 'localstorage',
        warning: 'Browser blocked IndexedDB; text changes saved, but binary files may not persist across reloads.',
      };
    } catch {
      return { ok: false, error: error?.message || 'Unable to save profile data.' };
    }
  }
}

export async function clearStoredProfile() {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(PROFILE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
    });
  } catch {
    // Ignore IDB clear failure
  }
  try {
    window.localStorage.removeItem(META_FALLBACK_KEY);
  } catch {
    // Ignore localStorage failure
  }
}

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateImageFile(file) {
  if (!file) return 'No file selected.';
  const lowerName = (file.name || '').toLowerCase();
  const hasValidExt = ALLOWED_IMAGE_EXTS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = ALLOWED_IMAGE_TYPES.includes((file.type || '').toLowerCase());

  if (!hasValidMime && !hasValidExt) {
    return 'Unsupported image format. Please upload a JPG, JPEG, PNG, or WEBP file.';
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `Image is too large (${formatBytes(file.size)}). Maximum allowed size is 5 MB.`;
  }
  return null;
}

export async function validateResumeFile(file) {
  if (!file) return 'No file selected.';
  const lowerName = (file.name || '').toLowerCase();
  const isPdfMime = (file.type || '').toLowerCase() === 'application/pdf';
  const isPdfExt = lowerName.endsWith('.pdf');

  if (!isPdfMime && !isPdfExt) {
    return 'Invalid file type. Please upload a valid PDF resume (.pdf).';
  }
  if (file.size > MAX_RESUME_BYTES) {
    return `PDF is too large (${formatBytes(file.size)}). Maximum allowed size is 10 MB.`;
  }

  // Verify the file actually starts with the PDF magic header (`%PDF-`)
  try {
    const headerBuffer = await file.slice(0, 5).arrayBuffer();
    const headerText = new TextDecoder('ascii').decode(headerBuffer);
    if (!headerText.startsWith('%PDF-')) {
      return 'This file does not appear to be a valid PDF document.';
    }
  } catch {
    // Allow if slice read fails in older contexts after MIME/ext check
  }

  return null;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email || '').trim());
}

export function normalizeUrl(raw) {
  const value = (raw || '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

export function validateSocialUrl(raw, expectedHost, label) {
  const value = (raw || '').trim();
  if (!value) return `${label} URL is required.`;
  const normalized = normalizeUrl(value);
  try {
    const parsed = new URL(normalized);
    if (!['https:', 'http:'].includes(parsed.protocol)) {
      return `${label} URL must start with https:// or http://.`;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (hostname !== expectedHost && !hostname.endsWith(`.${expectedHost}`)) {
      return `Please enter a valid ${label} link (e.g., https://${expectedHost}/...).`;
    }
    if (!parsed.pathname || parsed.pathname === '/') {
      return `Please include your ${label} profile path.`;
    }
    return null;
  } catch {
    return `Please enter a valid ${label} URL.`;
  }
}

export function getMonogram(fullName) {
  const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'VP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function validateProfileFields(draft) {
  const errors = {};
  if (!draft.name?.trim() || draft.name.trim().length < 2) {
    errors.name = 'Full name is required (at least 2 characters).';
  }
  if (!draft.headline?.trim() || draft.headline.trim().length < 4) {
    errors.headline = 'Professional title is required.';
  }
  if (!draft.bio?.trim() || draft.bio.trim().length < 15) {
    errors.bio = 'Short bio must be at least 15 characters.';
  }
  if (!draft.college?.trim() || draft.college.trim().length < 3) {
    errors.college = 'College / University is required.';
  }
  if (!draft.degree?.trim() || draft.degree.trim().length < 3) {
    errors.degree = 'Degree is required.';
  }
  const githubErr = validateSocialUrl(draft.github, 'github.com', 'GitHub');
  if (githubErr) errors.github = githubErr;

  const linkedinErr = validateSocialUrl(draft.linkedin, 'linkedin.com', 'LinkedIn');
  if (linkedinErr) errors.linkedin = linkedinErr;

  if (!isValidEmail(draft.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  return errors;
}

export async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  } catch {
    return false;
  }
}
