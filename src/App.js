import { BrowserRouter, Routes, Route, Router } from 'react-router-dom';

import Example from './pages/Example';
import Loading from './pages/Loading';

import Landing0 from './pages/landing/Landing0';
import Landing1 from './pages/landing/Landing1';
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
          <Route path="/" element={<Landing0 />}></Route>
          <Route path="/loading" element={<Loading />}></Route>
          <Route path="/landing1" element={<Landing1 />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
