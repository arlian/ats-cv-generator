import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppDataProvider } from './store/AppDataContext';
import TopBar from './components/TopBar';
import BuilderView from './builder/BuilderView';
import TrackerView from './tracker/TrackerView';

function App() {
  return (
    <AppDataProvider>
      <HashRouter>
        <div className="app-shell">
          <TopBar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/builder" replace />} />
              <Route path="/builder" element={<BuilderView />} />
              <Route path="/builder/:cvId" element={<BuilderView />} />
              <Route path="/builder/:cvId/snapshot/:snapshotId" element={<BuilderView />} />
              <Route path="/tracker" element={<TrackerView />} />
              <Route path="*" element={<Navigate to="/builder" replace />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AppDataProvider>
  );
}

export default App;
