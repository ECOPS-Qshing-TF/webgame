// pages/stage4/Stage4Template.js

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

  // 데이터 로딩 실패 시를 대비한 안전장치
  if (!data) {
    return <div>오류: URL 경로에 맞는 데이터를 찾을 수 없습니다.</div>;
  }
  
  // 이미지 스타일: 맞추기(contain) 유지
  const layoutStyle = {
    backgroundImage: `url(${data.bg})`,
    backgroundSize: 'contain', 
    backgroundRepeat: 'no-repeat', 
    backgroundPosition: 'top center', 
  };
  
  // Stage 2 패턴: Stage 1, 2, 3 코드는 하드코딩 유지
  const stageLabels = [<h4>싱</h4>, <h4>방</h4>, <h4>큐</h4>, 'STAGE\n4'];


  // 분기점 페이지 ('b') 처리
  if (id === 'b') {
    // showChoice는 c, d2에서 돌아올 때 true로 설정됨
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
              // Case 2: c, d2에서 돌아옴. 실제 QR 선택 버튼 표시
              <div>
                {/* 오답: 정상 QR이다 (실제 피싱 QR) 선택 시 d2로 이동 */}
                <button style={{ marginBottom: '8px' }} onClick={() => navigate('/stage4/d2')}>정상 QR이다</button> 
                {/* 정답: 피싱 QR이다 (정상 QR) 선택 시 code로 이동 */}
                <button onClick={() => navigate('/stage4/code')}>피싱 QR이다</button> 
              </div>
            ) : (
              // Case 1: a에서 처음 진입. 미리보기 버튼 표시 (초록색 공용 버튼 스타일 적용)
              <button 
                onClick={() => navigate('/stage4/c')} 
                // 별도의 inline 스타일을 제거하고 공용 버튼 스타일을 사용
              >
                미리보기를 적극 활용하자!
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 일반 페이지 ('a', 'c', 'd2') 처리
  
  // 'a' 페이지는 Pannel 컴포넌트를 사용하고, 다음 경로인 'b'로 이동 시 showChoice: false가 아닌 상태로 이동
  if (id === 'a') {
    return (
      <div className="layout" style={layoutStyle}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <ProgressBar currentStage={4} stageLabels={stageLabels} />
          <Pannel
            // a에서 b로 이동 시, b는 showChoice: false로 시작하여 미리보기 버튼을 보여줘야 합니다.
            // Pannel 내부 로직을 사용하며, next: '/stage4/b'가 실행됩니다.
            onButtonClick={() => navigate(data.next)} 
            buttonText={data.button}
          >
            {data.text}
          </Pannel>
        </div>
      </div>
    );
  }

  // 'c'나 'd2' (일반 페이지) 처리
  
  // 'c'나 'd2'에서는 'b'로 돌아갈 때 showChoice: true를 전달해야 B 페이지에서 선택지가 나옴.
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