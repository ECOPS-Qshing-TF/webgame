// pages/stage4/stage4Data.js

// 사용할 이미지들을 import 합니다.
import stage4a from '../../assets/stage4a.png';
import stage4b from '../../assets/stage4b.png';
import stage4c from '../../assets/stage4c.png';
import stage4D_2 from '../../assets/stage4d2.png'; // 오답 배경 이미지

const stage4Data = {
  // Stage4.js에서 이동할 /stage4/a 경로를 위한 데이터
  a: {
    bg: stage4a,
    text: '와이파이를 연결해야하는데...\n이게 진짜 와이파이 QR이 맞을까?',
    button: '잘 모르겠어 ...',
    next: '/stage4/b', // Next is b
  },
  // 분기점 페이지 1: 미리보기 안내 (첫 방문 시)
  b: {
    bg: stage4b,
    text: '아, 맞다!\n단축된 URL이 있을 때에는\n미리보기를 적극 활용해야 해!',
    // 버튼은 Stage4Template.js에서 상황에 따라 다르게 표시됩니다.
  },
  // 미리보기 페이지 (미리보기 버튼 클릭 시)
  c: {
    bg: stage4c,
    text: '헉! 와이파이가 아닌 이상한\n사이트로 연결되는 걸 미리보기를\n통해 알 수 있었어!',
    button: '돌아가서 다시 시도하기',
    next: '/stage4/b', // b로 돌아가서 선택지로 전환
  },
  // 정상 QR이다 (오답) 선택 시 보여줄 페이지 -> /stage4/d2
  d2: {
    bg: stage4D_2,
    text: '이런! 피싱 QR을 스캔하여 \n휴대폰이 이상해졌어! \n뭐가 문제였을까?',
    button: '다시 시도해보자!',
    next: '/stage4/b', // b로 돌아가서 선택지로 전환
  },
  // 피싱 QR이다 (정답) 선택 시 /stage4/code로 이동 (Stage4Code.js에서 처리)
};

export default stage4Data;