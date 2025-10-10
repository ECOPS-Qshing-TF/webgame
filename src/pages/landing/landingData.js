import BG1 from '../../assets/landing1.png';
import BG2 from '../../assets/landing2.png';
import BG4 from '../../assets/landing4.png';

const landingData = {
  landing1: {
    bg: BG1,
    text: '으아!!!! 시험이 일주일 밖에 남지 않았는데 또 졸아버렸어.\n잠이라도 깨게 차가운 물을 마시러 가보자',
    button: '정수기로 가자 !',
    next: '/landing/landing2',
  },
  landing2: {
    bg: BG2,
    text: '어라라\n정수기 옆에 너무나도 수상한 QR코드가 있는걸\n찍어봐야겠다 !!',
    button: 'QR 코드를 찍자',
    next: '/landing3',
  },
  landing4: {
    bg: BG4,
    text: '이럴수가 !!\n어쩔 수가 없다.\n탈출 코드를 찾아 떠나자',
    button: '탈출코드를 찾아 떠나자',
    next: '/stage1_1',
  },
};

export default landingData;
