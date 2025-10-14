import { useNavigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import '../../style.css';
import BG from '../../assets/landing.png';

export default function Landing0() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        height: '100vh',
        maxWidth: 'calc(100vh * 3 / 4)',
        display: 'flex',
        flexDirection: 'column',
        backgroundImage: `url(${BG})`,
        backgroundSize: 'cover',
        width: '100vw',
      }}
    >
      <Analytics />
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(0,0,0,0)',
            borderRadius: '30px 30px 0 0',
            padding: '24px',
          }}
        >
          <div
            style={{
              padding: '16px, 8px',
              marginBottom: '32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <h3 style={{ color: 'rgba(0,0,0,0)' }}>
              너비유지용문자너비유지용문자너비유지용문자너비유지용문자
            </h3>
          </div>
          <button onClick={() => navigate('/loadLanding')}>
            공대 벗에게 무슨 일이 있었던거지 ??
          </button>
        </div>
      </div>
    </div>
  );
}
