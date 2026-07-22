import type { AppData, AppDataFile } from '../types';
import { APP_DATA_VERSION } from '../types';

const STORAGE_KEY = 'applykit:data';

export function loadFromStorage(): AppData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AppData;
    if (!parsed || !Array.isArray(parsed.cvs) || !Array.isArray(parsed.applications)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveToStorage(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage unavailable or quota exceeded; autosave silently skipped
  }
}

export function buildExportFile(data: AppData): AppDataFile {
  return {
    version: APP_DATA_VERSION,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function parseImportFile(raw: string): AppData {
  const parsed = JSON.parse(raw) as Partial<AppDataFile> & Partial<AppData>;
  const data = 'data' in parsed && parsed.data ? parsed.data : (parsed as AppData);
  if (!data || !Array.isArray(data.cvs) || !Array.isArray(data.applications)) {
    throw new Error('This file is not a valid ApplyKit export.');
  }
  return data;
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
