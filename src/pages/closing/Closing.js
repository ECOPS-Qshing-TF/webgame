// pages/closing/Closing.js

import { useNavigate } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage2.png'; // 첫 페이지 배경

export default function Closing() {
  const navigate = useNavigate();

  return (
    <div className="layout" style={{ 
      backgroundImage: `url(${BG})`,
      backgroundSize: 'cover', // 배경 이미지 채우기
      backgroundPosition: 'center' // 배경 이미지 중앙 정렬
    }}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <ProgressBar
          currentStage={4} // 모든 스테이지를 완료했음을 표시
          stageLabels={[<h3>싱</h3>, <h3>방</h3>, <h3>큐</h3>, <h3>예</h3>]}
        />
        <Pannel buttonText="코드 조합하러 가기" onButtonClick={() => navigate('/closing/input')}>
          드디어 마지막 관문이야!
          <br />
          지금까지 모은 코드들을 조합해서
          <br />
          최종 암호를 풀어보자!
        </Pannel>
      </div>
    </div>
  );
}