import { useNavigate } from 'react-router-dom';

import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage2Code.png';

export default function Stage2Code() {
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
          stageLabels={[<h4>싱</h4>, <h3>방</h3>, 'STAGE\n3', 'STAGE\n4']}
        />

        <Pannel buttonText="코드를 획득했다 !" onButtonClick={() => navigate('/loadStage3')}>
          공지사항에 적혀있는 URL과 스캔해서 본 URL이 일치하는
          <br />
          도서관 페이지에 접속해야지.
          <br />
          코드는 "방" !
        </Pannel>
      </div>
    </div>
  );
}
