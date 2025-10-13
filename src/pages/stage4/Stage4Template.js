import { useNavigate, useParams, useLocation } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import stage4Data from './stage4Data';
import { useEffect } from 'react';

export default function Stage4Template() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const data = stage4Data[id];

  const layoutStyle = {
    backgroundImage: `url(${data.bg})`,
    backgroundSize: id === 'b' ? 'contain' : 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: id === 'b' ? 'center 30%' : 'center'
  };
  const containerStyle = { height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };
  const stageLabels = [<h4>싱</h4>, <h4>방</h4>, <h4>큐</h4>, 'STAGE\n4'];
  const baseBtn = { backgroundColor: '#00462a', color: '#fff', border: 'none', borderRadius: 12, padding: '12px 0', fontSize: 12, cursor: 'pointer' };

  useEffect(() => {
    if (id === 'b') {
      const { fromPreview, showChoice } = location.state || {};
      if (fromPreview === undefined) navigate('/stage4/b', { replace: true, state: { fromPreview: false, showChoice } });
    }
  }, [id, location.state, navigate]);

  if (id === 'b') {
    const { showChoice } = location.state || {};
    return (
      <div className="layout" style={layoutStyle}>
        <div style={containerStyle}>
          <ProgressBar currentStage={4} stageLabels={stageLabels} />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 200, marginBottom: 40 }}>
            <button style={{ ...baseBtn, padding: '10px 16px', width: 'fit-content', marginBottom: 12 }} onClick={() => navigate('/stage4/c', { state: { fromPreview: true, showChoice: true } })}>
              미리보기
            </button>
            <div style={{ backgroundColor: '#FFF8D1', padding: '12px 15px', borderRadius: 12, fontSize: 12, boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
              bit.ly/wifi...
            </div>
          </div>
          <div style={{ backgroundColor: '#fff', borderRadius: '30px 30px 0 0', padding: 24, boxShadow: '0 -4px 4px rgba(0,0,0,0.25)' }}>
            <div style={{ marginBottom: 32 }}>
              <h6 style={{ color: '#71727A', marginBottom: 24 }}>공대 벗 :</h6>
              <h3 style={{ whiteSpace: 'pre-line' }}>{data.text}</h3>
            </div>
            {showChoice ? (
              <div style={{ display: 'flex', gap: 16 }}>
                <button style={{ ...baseBtn, flex: 1 }} onClick={() => navigate('/stage4/d2', { state: { fromPreview: true, showChoice: true } })}>
                  정상 QR이다
                </button>
                <button style={{ ...baseBtn, flex: 1 }} onClick={() => navigate('/stage4/code')}>
                  피싱 QR이다
                </button>
              </div>
            ) : (
              <button style={{ ...baseBtn, width: '100%' }} onClick={() => navigate('/stage4/d2', { state: { fromPreview: true, showChoice: true } })}>
                미리보기를 적극 활용하자!
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'd2') {
    return (
      <div className="layout" style={layoutStyle}>
        <div style={containerStyle}>
          <ProgressBar currentStage={4} stageLabels={stageLabels} />
          <Pannel onButtonClick={() => navigate('/stage4/b', { state: { fromPreview: false, showChoice: false } })} buttonText="다시 시도하기">
            {data.text}
          </Pannel>
        </div>
      </div>
    );
  }

  const navOpt = id === 'c' || id === 'd2' ? { state: { showChoice: true, fromPreview: true } } : {};

  return (
    <div className="layout" style={layoutStyle}>
      <div style={containerStyle}>
        <ProgressBar currentStage={4} stageLabels={stageLabels} />
        <Pannel onButtonClick={() => navigate(data.next, navOpt)} buttonText={data.button}>
          {data.text}
        </Pannel>
      </div>
    </div>
  );
}
