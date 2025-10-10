import { useNavigate } from 'react-router-dom';

import '../../style.css';

import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage1Code.png';

export default function Stage1Code() {
  const navigate = useNavigate();
  return (
    <div
      className="layout"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundPosition: 'center 30%',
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
          currentStage={1}
          stageLabels={[<h3>싱</h3>, 'STAGE\n2', 'STAGE\n3', 'STAGE\n4']}
        />
        <Pannel buttonText="코드를 획득했다 !" onButtonClick={() => navigate('/loadStage2')}>
          이벤트 참여 페이지네,
          <br />
          제대로 된 QR을 찾았어!
          <br />
          이벤트 코드는 "싱"!
        </Pannel>
      </div>
    </div>
  );
}
