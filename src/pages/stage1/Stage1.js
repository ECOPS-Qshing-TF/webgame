import { useNavigate } from 'react-router-dom';

import '../../style.css';

import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage1.png';

export default function Stage1() {
  const navigate = useNavigate();
  return (
    <div
      className="layout"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundPosition: 'center 30%',
      }}
    >
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <ProgressBar currentStage={2} />
        <div
          style={{
            backgroundColor: 'white',
            borderRadius: '30px 30px 0 0',
            padding: '24px',
            boxShadow: '0 -4px 4px 0 rgba(0, 0, 0, 0.25)',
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
            <h6 style={{ marginBottom: '24px', color: '#71727A' }}>공대 벗 :</h6>
            <h3>
              공학도서관에서 이벤트를 하나보네 <br />
              QR 코드를 찍어 확인해볼까?
            </h3>
          </div>
          <button style={{ marginBottom: '8px' }} onClick={() => navigate('/stage1/a')}>
            QR 코드 찍어보기
          </button>
          <button onClick={() => navigate('/stage1/c')}>잠시만, 저게 뭐지 ?</button>
        </div>
      </div>
    </div>
  );
}
