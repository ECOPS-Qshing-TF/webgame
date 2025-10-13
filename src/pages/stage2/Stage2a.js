import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage2a.png';
import btn1 from '../../assets/qrbtn1.png';
import btn2 from '../../assets/qrbtn2.png';

export default function Stage2a() {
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

        <Pannel
          buttonText="각각의 QR을 눌러 스캔해보자!"
          onButtonClick={() => navigate('/stage2a')}
        >
          도서관 페이지 접속 QR과
          <br />
          보안 접속 QR이 있네 ...
          <br />
          어떤걸 선택할까 ?
        </Pannel>
      </div>
    </div>
  );
}
