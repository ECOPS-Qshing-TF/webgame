import { useNavigate, useParams, useLocation } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import stage4Data from './stage4Data';

export default function Stage4Template() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const data = stage4Data[id];


  if (!data) {
    return <div>오류: URL 경로에 맞는 데이터를 찾을 수 없습니다.</div>;
  }
  
  const layoutStyle = {
    backgroundImage: `url(${data.bg})`,
    backgroundSize: 'contain', 
    backgroundRepeat: 'no-repeat', 
    backgroundPosition: 'top center', 
  };
  
  const stageLabels = [<h4>싱</h4>, <h4>방</h4>, <h4>큐</h4>, 'STAGE\n4'];

  if (id === 'b') {
    const showChoice = location.state?.showChoice; 

    return (
      <div className="layout" style={layoutStyle}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <ProgressBar currentStage={4} stageLabels={stageLabels} />
          <div style={{ backgroundColor: 'white', borderRadius: '30px 30px 0 0', padding: '24px', boxShadow: '0 -4px 4px 0 rgba(0, 0, 0, 0.25)' }}>
            <div style={{ padding: '16px 8px', marginBottom: '32px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <h6 style={{ marginBottom: '24px', color: '#71727A' }}>공대 벗 :</h6>
              <h3 style={{ whiteSpace: 'pre-line' }}>{data.text}</h3>
            </div>
            {showChoice ? (
              <div>
                <button style={{ marginBottom: '8px' }} onClick={() => navigate('/stage4/d2')}>정상 QR이다</button> 
                <button onClick={() => navigate('/stage4/code')}>피싱 QR이다</button> 
              </div>
            ) : (
              <button 
                onClick={() => navigate('/stage4/c')} 
              >
                미리보기를 적극 활용하자!
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'a') {
    return (
      <div className="layout" style={layoutStyle}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <ProgressBar currentStage={4} stageLabels={stageLabels} />
          <Pannel
            onButtonClick={() => navigate(data.next)} 
            buttonText={data.button}
          >
            {data.text}
          </Pannel>
        </div>
      </div>
    );
  }

  const isChoiceTrigger = (id === 'c' || id === 'd2');
  const nextPath = data.next;
  const navigateOptions = isChoiceTrigger ? { state: { showChoice: true } } : {}; 

  return (
    <div className="layout" style={layoutStyle}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <ProgressBar 
          currentStage={4} 
          stageLabels={stageLabels} 
        />
        <Pannel
          onButtonClick={() => navigate(nextPath, navigateOptions)}
          buttonText={data.button}
        >
          {data.text}
        </Pannel>
      </div>
    </div>
  );
}