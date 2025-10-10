import { useNavigate } from 'react-router-dom';

import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage2.png';

export default function Stage2() {
  const navigate = useNavigate();

  return (
    <div
      className="layout"
      style={{
        backgroundImage: `url(${BG})`,
        backgroundSize: '100% auto',
        backgroundPosition: 'center top',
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
          currentStage={2}
          stageLabels={[<h4>싱</h4>, 'STAGE\n2', 'STAGE\n3', 'STAGE\n4']}
        />
        <Pannel buttonText="확인하러 가보자" onButtonClick={() => navigate('/stage2a')}>
          이번에는 어디로 가볼까 ...
          <br />
          공지사항 게시판이 눈에 띈다
          <br />
          가보자 !
        </Pannel>
      </div>
    </div>
  );
}
