import { DEFAULT_KEEPSAKE_STATE } from '../data/seedData';
import { KeepsakeState } from '../types/keepsake';

const STORAGE_KEY = 'kaveri_sameer_keepsake_v4';

export function loadKeepsake(): KeepsakeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_KEEPSAKE_STATE;
    const parsed = JSON.parse(raw) as Partial<KeepsakeState>;
    // The keepsake is read-only: all content comes from the seed file.
    // Only which letters were opened and Kaveri's sent notes are remembered.
    const opened = new Set(
      (parsed.letters ?? []).filter((l) => l.isOpened).map((l) => l.id)
    );
    return {
      ...DEFAULT_KEEPSAKE_STATE,
      letters: DEFAULT_KEEPSAKE_STATE.letters.map((l) =>
        opened.has(l.id) ? { ...l, isOpened: true } : l
      ),
      capsules: parsed.capsules ?? DEFAULT_KEEPSAKE_STATE.capsules,
    };
  } catch {
    return DEFAULT_KEEPSAKE_STATE;
  }
}

export function saveKeepsake(state: KeepsakeState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/**
 * Compresses an uploaded image file via Canvas so it stores smoothly inside localStorage.
 */
export function compressImageFile(file: File, maxDim = 1400, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Selected file is not a valid image.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
