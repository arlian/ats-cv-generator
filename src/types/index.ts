export * from './cv';
export * from './tracker';

import type { Cv } from './cv';
import type { Application } from './tracker';

export interface AppData {
  cvs: Cv[];
  applications: Application[];
}

export function emptyAppData(): AppData {
  return {
    cvs: [],
    applications: [],
  };
}

export const APP_DATA_VERSION = 1;

export interface AppDataFile {
  version: number;
  exportedAt: string;
  data: AppData;
}
