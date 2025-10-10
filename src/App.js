import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Example from './pages/Example';
import Loading from './pages/Loading';

import Landing0 from './pages/landing/Landing0'; //랜딩페이지
import Landing3 from './pages/landing/Landing3'; //찰칵 트랜지션
import LandingTemplate from './pages/landing/LandingTemplate';

import Stage1 from './pages/stage1/Stage1';
import Stage1Template from './pages/stage1/Stage1Template';
import Stage1Code from './pages/stage1/Stage1Code';

import Stage2 from './pages/stage2/Stage2';
import Stage2a from './pages/stage2/Stage2a';
import Stage2d from './pages/stage2/Stage2d';
import Stage2Code from './pages/stage2/Stage2Code';
import Stage2Template from './pages/stage2/Stage2Template';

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
          <Route path="/loadLanding" element={<Loading nextPage="/landing/1" />} />
          <Route path="/landing/:id" element={<LandingTemplate />} />
          <Route path="/landing3" element={<Landing3 />} />

          <Route path="/stage1" element={<Stage1 />} />
          <Route path="/loadStage1" element={<Loading nextPage="/stage1" />} />
          <Route path="/stage1/:id" element={<Stage1Template />} />
          <Route path="/stage1Code" element={<Stage1Code />} />

          <Route path="/stage2" element={<Stage2 />} />
          <Route path="/loadStage2" element={<Loading nextPage="/stage2" />} />
          <Route path="/stage2a" element={<Stage2a />} />
          <Route path="/stage2d" element={<Stage2d />} />
          <Route path="/stage2Code" element={<Stage2Code />} />
          <Route path="/stage2/:id" element={<Stage2Template />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
