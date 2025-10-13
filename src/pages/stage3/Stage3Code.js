import { useNavigate } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage3c.png';

export default function Stage3C() {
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
          currentStage={3}
          stageLabels={[<h4>싱</h4>, <h4>방</h4>, <h3>큐</h3>, 'STAGE\n4']}
        />
        <Pannel buttonText="코드를 획득했다 !" onButtonClick={() => navigate('/loadStage4')}>
          정상 QR을 스캔하여 정상적으로
          <br />
          접속되었어 !
          <br />
          기기 연결 코드는 “큐” ! ( ͡° ͜ʖ ͡°)
        </Pannel>
      </div>
    </div>
  );
}