import EditorPage from './pages/EditorPage';
import LandingPage from './pages/LandingPage.tsx';
import { Routes, Route } from 'react-router-dom';
import ManualPage from './pages/ManualPage.tsx';
import { DeprecationBar } from './ui/DeprecationBar.tsx';
import { DeprecationNotice } from './ui/DeprecationNotice.tsx';

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div>
            <DeprecationNotice />
            <LandingPage />
            <DeprecationBar />
          </div>
        }
      ></Route>
      <Route path="/app" element={<EditorPage />}></Route>
      <Route path="/manual" element={<ManualPage />}></Route>
    </Routes>
  );
}
