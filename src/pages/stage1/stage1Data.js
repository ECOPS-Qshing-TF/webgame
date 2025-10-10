import BGa from '../../assets/stage1a.png';
import BGb from '../../assets/stage1b.png';
import BGc from '../../assets/stage1c.png';

const stage1Data = {
  a: {
    bg: BGa,
    text: 'QR을 찍어보기로 했어 !\n그런데 뭔가 ... 이상하지 않아?\nQR 코드 스티커가 덧붙여진 것 같은데 ?',
    button: '접속 사이트를 확인하자',
    next: '/stage1/b',
  },
  b: {
    bg: BGb,
    text: '헉 ! 이상한 페이지로 접속됐어 !\n누가 다른 QR 코드를 위에 붙여놨놔봐 ...조심해야겠어',
    button: '돌아가기',
    next: '/stage1',
  },
  c: {
    bg: BGc,
    text: '스티커를 떼어냈더니\n진짜 QR코드가 나왔어!\n방금 건 피싱 QR이야, 조심해!',
    button: 'QR 코드 찍기',
    next: '/stage1Code',
  },
};

export default stage1Data;
