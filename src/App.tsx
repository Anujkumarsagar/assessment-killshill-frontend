import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './layout/AppShell';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { SignalsPage } from './pages/SignalsPage';
import { CreateSignalPage } from './pages/CreateSignalPage';
import { SignalDetailPage } from './pages/SignalDetailPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<LeaderboardPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/signals" element={<SignalsPage />} />
          <Route path="/create-signal" element={<CreateSignalPage />} />
          <Route path="/signal-detail/:id" element={<SignalDetailPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;