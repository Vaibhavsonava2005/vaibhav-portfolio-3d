import React, { useState } from 'react';
import CanvasWrapper from './components/canvas/CanvasWrapper';
import Overlay from './components/ui/Overlay';
import DarkModeToggle from './components/ui/DarkModeToggle';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';

function App() {
  const [darkUniverse, setDarkUniverse] = useState(true);

  return (
    <>
      <ErrorBoundary>
        <CanvasWrapper darkUniverse={darkUniverse} />
      </ErrorBoundary>
      <Overlay />
      <DarkModeToggle isDark={darkUniverse} toggle={() => setDarkUniverse(!darkUniverse)} />
    </>
  );
}

export default App;
