import React from 'react';
import { motion } from 'framer-motion';
import '../../style.css';

export default function CreditPage() {
  const handleFeedbackButtonClick = () => {
    const surveyLink =
      'https://docs.google.com/forms/d/e/1FAIpQLSeqcaDiblO-bHsjrxN_SDozOr-kpQGrRvv37wiCQ4B5RCEpyA/viewform?usp=header'; //여기 구글폼 넣기 예시로 사캠 넣어둠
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
        position: 'relative',
      }}
    >
      <div
        style={{
          height: '100%',
          width: '100%',
          backgroundColor: '#00462a',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#71727a',
          position: 'relative',
        }}
      >
        <div style={{ color: 'white', margin: '8px', textAlign: 'center' }}>
          <h4>아무 QR이나 스캔했더니</h4>
          <h2>시험기간 공도에 갇혀버렸어 !</h2>
        </div>
        <h5>이화여자대학교 정보보안동아리 ECOPS 제작</h5>

        <button
          onClick={handleFeedbackButtonClick}
          style={{
            backgroundColor: 'white',
            color: '#00462a',
            position: 'absolute',
            bottom: '0',
          }}
        >
          게임 후기 남기고 기프티콘 받으러 가기 !
        </button>
      </div>
    </motion.div>
  );
}
