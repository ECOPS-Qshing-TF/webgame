import { useNavigate } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage3.png';

export default function Stage3() {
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
          currentStage={3}
          stageLabels={[<h4>싱</h4>, <h4>방</h4>, 'STAGE\n3', 'STAGE\n4']}
        />
        <Pannel buttonText="프린트하러 가자!" onButtonClick={() => navigate('/stage3/a')}>
          시험 공부하며 열심히 필기한
          <br />
          것을 프린트해볼까...
        </Pannel>
      </div>
    </div>
  );
}