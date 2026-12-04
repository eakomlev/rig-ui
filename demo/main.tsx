import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import { ThemeProvider, type Mode } from '../src/ThemeProvider';
import { Dashboard } from './Dashboard';

function App() {
  const [mode, setMode] = useState<Mode>('dark');
  return <ThemeProvider mode={mode}><Dashboard setTheme={setMode} /></ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<App />);
