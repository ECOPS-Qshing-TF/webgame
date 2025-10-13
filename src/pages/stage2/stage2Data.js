import BGb from '../../assets/stage2b.png';
import BGc from '../../assets/stage2c.png';
import BGe from '../../assets/stage2e.png';

const stage2Data = {
  b: {
    bg: BGb,
    text: '도서관 페이지 접속 QR이다.\n이 사이트에 접근해도 될까?',
    button: '공지사항으로 돌아가기',
    next: '/stage2a',
  },
  c: {
    bg: BGc,
    text: '보안 접속이 그냥 접속보다는 안전할까 ?\n잘 확인해보자.',
    button: '공지사항으로 돌아가기',
    next: '/stage2d',
  },
  e: {
    bg: BGe,
    text: '스티커를 떼어냈더니\n진짜 QR코드가 나왔어!\n방금 건 피싱 QR이야, 조심해!',
    button: '다시 해보기',
    next: '/stage2d',
  },
};

export default stage2Data;
