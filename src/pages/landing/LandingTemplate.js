import { useNavigate, useParams } from 'react-router-dom';

import '../../style.css';
import Pannel from '../../components/Pannel';
import landingData from './landingData';

export default function LandingTemplate() {
  const navigate = useNavigate();
  const { id } = useParams(); // ex: "landing1"
  const data = landingData[id];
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
          justifyContent: 'flex-end',
        }}
      >
        <Pannel onButtonClick={() => navigate(data.next)} buttonText={data.button}>
          {data.text}
        </Pannel>
      </div>
    </div>
  );
}
