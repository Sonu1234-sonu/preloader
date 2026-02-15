import { useState } from 'react';
import Preloader from './components/Preloader';
import Home from './components/Home';
export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <>
      {!preloaderDone ? (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      ) : (
        <Home />
      )}
    </>
  );
}
