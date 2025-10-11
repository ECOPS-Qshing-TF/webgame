import stage3a from '../../assets/stage3a.png';
import stage3b from '../../assets/stage3b.png'; 
import stage3b2 from '../../assets/stage3b2.png'; 
import stage3c2 from '../../assets/stage3c2.png'; 

const stage3Data = {

  a: {
    bg: stage3a,
    text: '어라? 그런데 왜 프린터기 연결\nQR이 2개지??',
    button: '뭐가 진짜일까?',
    next: '/stage3/b',
  },

  b: {
    bg: stage3b,
    text: '휴대폰으로 스캔해보니 도메인\n미리보기를 볼 수 있다!\n뭐가 진짜일까?',
  },

  b2: {
    bg: stage3b2,
    text: '휴대폰으로 스캔해보니 도메인\n미리보기를 볼 수 있다!\n뭐가 진짜일까?',
  },

  c2: {
    bg: stage3c2,
    text: '피싱 QR을 스캔하여 휴대폰이\n위험해졌어!!\n피싱 QR은 도메인이 조금 이상한 것 같아 ...',
    button: '다시 시도해보자!',
    next: '/stage3/b2',
  },
};

export default stage3Data;