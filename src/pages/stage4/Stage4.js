// pages/stage4/Stage4.js

import { useNavigate } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage4.png';

export default function Stage4() {
  const navigate = useNavigate();

  return (
    <div
      className="layout"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <ProgressBar
          currentStage={4}
          // Stage 2 패턴: Stage 1, 2, 3 코드를 하드코딩
          stageLabels={[<h4>싱</h4>, <h4>방</h4>, <h4>큐</h4>, 'STAGE\n4']}
        />
        <Pannel buttonText="검색해보자!" onButtonClick={() => navigate('/stage4/a')}>
            시험 공부하다가 궁금한 점이
            <br />
            생겼는데 검색해볼까?
        </Pannel>
      </div>
    </div>
  );
}