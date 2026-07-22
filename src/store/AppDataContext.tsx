import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { Application, AppData, Cv, CvData } from '../types';
import { emptyCvData } from '../types';
import { makeId } from '../lib/id';
import { createSeedAppData } from '../lib/seed';
import { loadFromStorage, saveToStorage } from './storage';

type Action =
  | { type: 'IMPORT_DATA'; data: AppData }
  | { type: 'ADD_CV'; id: string; name: string; baseData?: CvData }
  | { type: 'RENAME_CV'; cvId: string; name: string }
  | { type: 'DELETE_CV'; cvId: string }
  | { type: 'UPDATE_CV_DATA'; cvId: string; data: CvData }
  | { type: 'ADD_SNAPSHOT'; cvId: string; snapshotId: string; name: string }
  | { type: 'DELETE_SNAPSHOT'; cvId: string; snapshotId: string }
  | { type: 'ADD_APPLICATION'; application: Application }
  | { type: 'UPDATE_APPLICATION'; applicationId: string; patch: Partial<Application> }
  | { type: 'DELETE_APPLICATION'; applicationId: string };

function reducer(state: AppData, action: Action): AppData {
  const now = new Date().toISOString();
  switch (action.type) {
    case 'IMPORT_DATA':
      return action.data;

    case 'ADD_CV': {
      const cv: Cv = {
        id: action.id,
        name: action.name,
        createdAt: now,
        updatedAt: now,
        data: action.baseData ?? emptyCvData(),
        snapshots: [],
      };
      return { ...state, cvs: [...state.cvs, cv] };
    }

    case 'RENAME_CV':
      return {
        ...state,
        cvs: state.cvs.map((cv) =>
          cv.id === action.cvId ? { ...cv, name: action.name, updatedAt: now } : cv,
        ),
      };

    case 'DELETE_CV':
      return {
        ...state,
        cvs: state.cvs.filter((cv) => cv.id !== action.cvId),
        applications: state.applications.map((app) =>
          app.cvId === action.cvId ? { ...app, cvId: null, cvSnapshotId: null } : app,
        ),
      };

    case 'UPDATE_CV_DATA':
      return {
        ...state,
        cvs: state.cvs.map((cv) =>
          cv.id === action.cvId ? { ...cv, data: action.data, updatedAt: now } : cv,
        ),
      };

    case 'ADD_SNAPSHOT':
      return {
        ...state,
        cvs: state.cvs.map((cv) =>
          cv.id === action.cvId
            ? {
                ...cv,
                snapshots: [
                  ...cv.snapshots,
                  { id: action.snapshotId, name: action.name, createdAt: now, data: cv.data },
                ],
              }
            : cv,
        ),
      };

    case 'DELETE_SNAPSHOT':
      return {
        ...state,
        cvs: state.cvs.map((cv) =>
          cv.id === action.cvId
            ? { ...cv, snapshots: cv.snapshots.filter((s) => s.id !== action.snapshotId) }
            : cv,
        ),
        applications: state.applications.map((app) =>
          app.cvSnapshotId === action.snapshotId ? { ...app, cvSnapshotId: null } : app,
        ),
      };

    case 'ADD_APPLICATION':
      return { ...state, applications: [...state.applications, action.application] };

    case 'UPDATE_APPLICATION':
      return {
        ...state,
        applications: state.applications.map((app) =>
          app.id === action.applicationId ? { ...app, ...action.patch, updatedAt: now } : app,
        ),
      };

    case 'DELETE_APPLICATION':
      return {
        ...state,
        applications: state.applications.filter((app) => app.id !== action.applicationId),
      };

    default:
      return state;
  }
}

function initAppData(): AppData {
  const stored = loadFromStorage();
  if (stored) return stored;
  return createSeedAppData();
}

interface AppDataContextValue {
  data: AppData;
  importData: (data: AppData) => void;
  addCv: (name: string, baseData?: CvData) => string;
  renameCv: (cvId: string, name: string) => void;
  deleteCv: (cvId: string) => void;
  updateCvData: (cvId: string, data: CvData) => void;
  addSnapshot: (cvId: string, name: string) => string;
  deleteSnapshot: (cvId: string, snapshotId: string) => void;
  addApplication: (application: Application) => void;
  updateApplication: (applicationId: string, patch: Partial<Application>) => void;
  deleteApplication: (applicationId: string) => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [data, dispatch] = useReducer(reducer, undefined, initAppData);

  useEffect(() => {
    saveToStorage(data);
  }, [data]);

  const importData = useCallback((next: AppData) => dispatch({ type: 'IMPORT_DATA', data: next }), []);

  const addCv = useCallback((name: string, baseData?: CvData) => {
    const id = makeId();
    dispatch({ type: 'ADD_CV', id, name, baseData });
    return id;
  }, []);

  const renameCv = useCallback((cvId: string, name: string) => dispatch({ type: 'RENAME_CV', cvId, name }), []);
  const deleteCv = useCallback((cvId: string) => dispatch({ type: 'DELETE_CV', cvId }), []);
  const updateCvData = useCallback(
    (cvId: string, cvData: CvData) => dispatch({ type: 'UPDATE_CV_DATA', cvId, data: cvData }),
    [],
  );
  const addSnapshot = useCallback((cvId: string, name: string) => {
    const snapshotId = makeId();
    dispatch({ type: 'ADD_SNAPSHOT', cvId, snapshotId, name });
    return snapshotId;
  }, []);
  const deleteSnapshot = useCallback(
    (cvId: string, snapshotId: string) => dispatch({ type: 'DELETE_SNAPSHOT', cvId, snapshotId }),
    [],
  );
  const addApplication = useCallback(
    (application: Application) => dispatch({ type: 'ADD_APPLICATION', application }),
    [],
  );
  const updateApplication = useCallback(
    (applicationId: string, patch: Partial<Application>) =>
      dispatch({ type: 'UPDATE_APPLICATION', applicationId, patch }),
    [],
  );
  const deleteApplication = useCallback(
    (applicationId: string) => dispatch({ type: 'DELETE_APPLICATION', applicationId }),
    [],
  );

  const value = useMemo<AppDataContextValue>(
    () => ({
      data,
      importData,
      addCv,
      renameCv,
      deleteCv,
      updateCvData,
      addSnapshot,
      deleteSnapshot,
      addApplication,
      updateApplication,
      deleteApplication,
    }),
    [
      data,
      importData,
      addCv,
      renameCv,
      deleteCv,
      updateCvData,
      addSnapshot,
      deleteSnapshot,
      addApplication,
      updateApplication,
      deleteApplication,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
