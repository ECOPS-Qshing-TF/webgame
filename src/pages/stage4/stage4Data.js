import stage4a from '../../assets/stage4a.png';
import stage4b from '../../assets/stage4b.png';
import stage4c from '../../assets/stage4c.png';
import stage4D_2 from '../../assets/stage4d2.png'; 

const stage4Data = {

  a: {
    bg: stage4a,
    text: '와이파이를 연결해야하는데...\n이게 진짜 와이파이 QR이 맞을까?',
    button: '잘 모르겠어 ...',
    next: '/stage4/b', 
  },

  b: {
    bg: stage4b,
    text: '아, 맞다!\n단축된 URL이 있을 때에는\n미리보기를 적극 활용해야 해!',
  },

  c: {
    bg: stage4c,
    text: '헉! 와이파이가 아닌 이상한\n사이트로 연결되는 걸 미리보기를\n통해 알 수 있었어!',
    button: '돌아가서 다시 시도하기',
    next: '/stage4/b', 
  },

  d2: {
    bg: stage4D_2,
    text: '이런! 피싱 QR을 스캔하여 \n휴대폰이 이상해졌어! \n뭐가 문제였을까?',
    button: '다시 시도해보자!',
    next: '/stage4/b', 
  },
};

export default stage4Data;