import { useNavigate } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage4d.png'; // 정답 배경화면

export default function Stage4Code() {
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
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <ProgressBar
          currentStage={4}
          // Stage 2 패턴: Stage 4에 획득한 코드 '예'를 <h3>로 표시
          stageLabels={[<h4>싱</h4>, <h4>방</h4>, <h4>큐</h4>, <h3>예</h3>]}
        />
        {/* --- 수정된 부분: onButtonClick의 navigate 경로를 '/loadClosing'으로 변경 --- */}
        <Pannel buttonText="코드를 획득했다 !" onButtonClick={() => navigate('/loadClosing')}>
          역시! 진짜 와이파이 QR은 다른 곳에
          <br />
          숨어 있었어!
          <br />
          와이파이 연결 코드는 "예"!
        </Pannel>
      </div>
    </div>
  );
}
