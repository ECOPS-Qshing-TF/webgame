import React from 'react';
import { motion } from 'framer-motion';
import '../../style.css'; 

export default function CreditPage() {

  const handleFeedbackButtonClick = () => {
    const surveyLink = 'https://cyber.ewha.ac.kr/'; //여기 구글폼 넣기 예시로 사캠 넣어둠
    window.open(surveyLink, '_blank');
  };

  return (
    <motion.div

      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}

      style={{
        height: '100vh',
        width: '100%',
        maxWidth: 'calc(100vh * 9 / 16)', 
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between', 
        alignItems: 'center',
        backgroundColor: '#00462a', 
        color: 'white',
        padding: '60px 24px 40px 24px',
        boxSizing: 'border-box',
        textAlign: 'center',
      }}
    >
  
      <div>
        <div style={{ marginBottom: '40px' }}>
          <h4>아무 QR이나 스캔했더니</h4>
          <h2 style={{ marginTop: '8px' }}>시험기간 공도에 갇혀버렸어 !</h2>
        </div>

        <div style={{ color: '#E0E0E0', lineHeight: 1.7 }}>
          <p style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>
            이화여자대학교 정보보안동아리 ECOPS 제작
          </p>
          <p style={{ fontSize: '14px', marginBottom: '20px' }}>KUCIS 캠페인 TF 큐싱 팀</p>
          <div style={{ fontSize: '14px' }}>
            <p>12기 사이버보안학과 조휘정</p>
            <p>15기 사이버보안학과 석윤서</p>
            <p>16기 사이버보안학과 공지영</p>
            <p>16.5기 컴퓨터공학과 이현진</p>
          </div>
        </div>
      </div>
      <button
        onClick={handleFeedbackButtonClick}
        style={{
          width: '100%',
          padding: '18px 16px',
          borderRadius: '15px',
          backgroundColor: 'white',
          color: '#00462a',
          fontSize: '16px',
          fontWeight: 'bold',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)', 
        }}
      >
        게임 후기 남기고 기프티콘 받아가기 !
      </button>
    </motion.div>
  );
}

