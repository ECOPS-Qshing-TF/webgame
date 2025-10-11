import { useNavigate, useParams } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import stage3Data from './stage3Data';

export default function Stage3Template() {
  const navigate = useNavigate();
  const { id } = useParams();
  const data = stage3Data[id];

  const commonLayoutStyle = {
    backgroundImage: `url(${data.bg})`,
    backgroundSize: id === 'b' || id === 'b2' ? 'contain' : 'cover',
    backgroundPosition: id === 'b' || id === 'b2' ? 'top' : 'center',
    backgroundRepeat: 'no-repeat',
  };

  const containerStyle = {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  };

  const stageLabels = [<h4>싱</h4>, <h4>방</h4>, 'STAGE\n3', 'STAGE\n4'];

  if (id === 'b' || id === 'b2') {
    return (
      <div className="layout" style={commonLayoutStyle}>
        <div style={containerStyle}>
          <ProgressBar currentStage={3} stageLabels={stageLabels} />
          <div style={{ backgroundColor: 'white', borderRadius: '30px 30px 0 0', padding: '24px', boxShadow: '0 -4px 4px 0 rgba(0, 0, 0, 0.25)' }}>
            <div style={{ padding: '16px 8px', marginBottom: '32px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <h6 style={{ marginBottom: '24px', color: '#71727A' }}>공대 벗 :</h6>
              <h3 style={{ whiteSpace: 'pre-line' }}>{data.text}</h3>
            </div>
            <button style={{ marginBottom: '8px' }} onClick={() => navigate('/stage3/c')}>왼쪽 QR</button>
            <button onClick={() => navigate('/stage3/c2')}>오른쪽 QR</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="layout" style={commonLayoutStyle}>
      <div style={containerStyle}>
        <ProgressBar currentStage={3} stageLabels={stageLabels} />
        <Pannel onButtonClick={() => navigate(data.next)} buttonText={data.button}>
          {data.text}
        </Pannel>
      </div>
    </div>
  );
}