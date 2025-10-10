import { useNavigate, useParams } from 'react-router-dom';

import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import stage1Data from './stage1Data';

export default function Stage1Template() {
  const navigate = useNavigate();
  const { id } = useParams(); // ex: "landing1"
  const data = stage1Data[id];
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
        <ProgressBar currentStage={1} />
        <Pannel onButtonClick={() => navigate(data.next)} buttonText={data.button}>
          {data.text}
        </Pannel>
      </div>
    </div>
  );
}
