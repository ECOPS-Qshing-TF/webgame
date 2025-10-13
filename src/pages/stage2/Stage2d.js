import { useNavigate } from 'react-router-dom';

import '../../style.css';

import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage2a.png';
import btn1 from '../../assets/qrbtn1.png';
import btn2 from '../../assets/qrbtn2.png';

export default function Stage1_code() {
  const navigate = useNavigate();
  return (
    <div
      className="layout"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: '100% auto',
        backgroundPosition: 'center top',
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
        <ProgressBar
          currentStage={2}
          stageLabels={[<h4>싱</h4>, 'STAGE\n2', 'STAGE\n3', 'STAGE\n4']}
        />
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          <button
            onClick={() => navigate('/stage2/b')}
            style={{ backgroundColor: 'rgba(0,0,0,0)' }}
          >
            <img src={btn1} alt="도서관 페이지 접속" style={{ width: '80%' }} />
          </button>
          <button
            onClick={() => navigate('/stage2/c')}
            style={{ backgroundColor: 'rgba(0,0,0,0)' }}
          >
            <img src={btn2} alt="보안 접속" style={{ width: '80%' }} />
          </button>
        </div>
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
            <h3 style={{ whiteSpace: 'pre-line' }}>
              도서관 페이지 접속 QR과
              <br />
              보안 접속 QR이 있네 ... <br />
              어떤걸 선택할까 ?
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'row' }}>
            <button style={{ marginRight: '16px' }} onClick={() => navigate('/stage2Code')}>
              도서관 페이지 QR
            </button>
            <button onClick={() => navigate('/stage2/e')}>보안 접속 QR</button>
          </div>
        </div>
      </div>
    </div>
  );
}
