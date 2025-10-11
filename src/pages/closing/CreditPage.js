import React from 'react';
import { motion } from 'framer-motion';
// --- 수정된 부분: style.css 경로를 '../'에서 '../../'로 변경 ---
import '../../style.css'; 

/**
 * 게임 완료 후 보여줄 크레딧 페이지 컴포넌트입니다.
 * 제공된 이미지를 바탕으로 디자인되었습니다.
 */
export default function CreditPage() {
  // 후기 남기기 버튼 클릭 시 동작할 함수
  const handleFeedbackButtonClick = () => {
    alert('설문지 링크 넣기!');
  };

  return (
    <motion.div
      // 페이지 전환 애니메이션 설정
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      // 전체 레이아웃 스타일
      style={{
        height: '100vh',
        width: '100%',
        maxWidth: 'calc(100vh * 9 / 16)', // 세로가 긴 화면 비율 유지
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between', // 콘텐츠와 버튼을 위아래로 분리
        alignItems: 'center',
        backgroundColor: '#00462a', // 배경색
        color: 'white',
        padding: '60px 24px 40px 24px', // 상하좌우 여백
        boxSizing: 'border-box',
        textAlign: 'center',
      }}
    >
      {/* 상단 텍스트 콘텐츠 영역 */}
      <div>
        <div style={{ marginBottom: '40px' }}>
          <h4>아무 QR이나 스캔했더니</h4>
          <h2 style={{ marginTop: '8px' }}>시험기간 공도에 갇혀버렸어 !</h2>
        </div>

        {/* 제작 크레딧 영역 */}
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

      {/* 하단 버튼 */}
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
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)', // 버튼 그림자 효과
        }}
      >
        게임 후기 남기고 기프티콘 받아가기 !
      </button>
    </motion.div>
  );
}

