// pages/closing/ClosingInput.js

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../style.css';
import BG from '../../assets/stage2.png'; // 코드 입력 배경

// 실패 시 팝업(모달) 컴포넌트
const FailModal = ({ onClose }) => (
  <div style={{
    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.6)', zIndex: 100,
    display: 'flex', justifyContent: 'center', alignItems: 'center'
  }}>
    <div style={{
      backgroundColor: 'white', padding: '32px', borderRadius: '20px',
      textAlign: 'center', width: '80%', maxWidth: '350px'
    }}>
      <h3 style={{ marginBottom: '24px' }}>잘못된 코드입니다!</h3>
      <button onClick={onClose}>확인</button>
    </div>
  </div>
);

export default function ClosingInput() {
  const [inputCode, setInputCode] = useState('');
  const [showFailModal, setShowFailModal] = useState(false);
  const navigate = useNavigate();
  const correctCode = '큐싱예방';

  const handleCheckCode = () => {
    if (inputCode === correctCode) {
      navigate('/closing/end'); // 정답이면 최종 엔딩 페이지로 이동
    } else {
      setShowFailModal(true);
    }
  };

  const closeFailModal = () => {
    setShowFailModal(false);
    setInputCode('');
  };

  return (
    <div className="layout" style={{ 
      backgroundImage: `url(${BG})`,
      backgroundSize: 'cover', // 배경 이미지 채우기
      backgroundPosition: 'center' // 배경 이미지 중앙 정렬
    }}>
      {showFailModal && <FailModal onClose={closeFailModal} />}
      <div style={{
        height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '24px', backgroundColor: 'rgba(0, 0, 0, 0.6)'
      }}>
        <div style={{ textAlign: 'center', backgroundColor: 'white', padding: '32px 24px', borderRadius: '20px' }}>
          <h4 style={{ marginBottom: '16px' }}>지금까지 모은 힌트를 조합해<br />최종 암호를 입력해봐!</h4>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', margin: '24px 0' }}>
            {['싱', '방', '큐', '예'].map(hint => (
              <span key={hint} style={{ padding: '10px 15px', backgroundColor: '#00462a', color: 'white', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold' }}>
                {hint}
              </span>
            ))}
          </div>
          <input
            type="text" value={inputCode} onChange={(e) => setInputCode(e.target.value)}
            placeholder="최종 암호를 입력하세요"
            style={{
              width: '100%', padding: '16px', fontSize: '18px', textAlign: 'center',
              borderRadius: '12px', border: '1px solid #ddd', margin: '16px 0', boxSizing: 'border-box'
            }}
          />
          <button onClick={handleCheckCode}>탈출하기</button>
        </div>
      </div>
    </div>
  );
}