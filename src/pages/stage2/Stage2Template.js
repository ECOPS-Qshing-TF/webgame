import { useNavigate, useParams, useLocation } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import stage2Data from './stage2Data';

export default function Stage2Template() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();

  const data = stage2Data[id];

  return (
    <div
      className="layout"
      style={{
        backgroundImage: `url(${data.bg})`,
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
        <Pannel onButtonClick={() => navigate(data.next)} buttonText={data.button}>
          {data.text}
        </Pannel>
      </div>
    </div>
  );
}
