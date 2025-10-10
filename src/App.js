import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Example from './pages/Example';
import Loading from './pages/Loading';

import Landing0 from './pages/landing/Landing0';
import Landing3 from './pages/landing/Landing3';
import LandingTemplate from './pages/landing/LandingTemplate';

import Stage1_1 from './pages/stage1/stage1_1';

import './App.css';

function App() {
  return (
    <div
      style={{
        height: '100vh',
        maxWidth: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignContent: 'center',
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing0 />} />
          <Route path="/loadLanding" element={<Loading nextPage="/landing/landing1" />} />
          <Route path="/landing/:id" element={<LandingTemplate />} />
          <Route path="/landing3" element={<Landing3 />} />

          <Route path="/stage1_1" element={<Stage1_1 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
