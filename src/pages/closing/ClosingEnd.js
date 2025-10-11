import { useNavigate } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import ProgressBar from '../../components/ProgressBar';
import BG from '../../assets/stage5.png'; // 최종 엔딩 배경

export default function ClosingEnd() {
  const navigate = useNavigate();

  return (
    <div className="layout" style={{ 
      backgroundImage: `url(${BG})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div style={{
        height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', backgroundColor: 'rgba(0, 0, 0, 0.4)'
      }}>
        <ProgressBar
          currentStage={4}
          stageLabels={[<h3>싱</h3>, <h3>방</h3>, <h3>큐</h3>, <h3>예</h3>]}
        />
        {/* 'END' 버튼 클릭 시 '/credit' 경로로 이동하도록 수정합니다. */}
        <Pannel buttonText="END" onButtonClick={() => navigate('/credit')}>
          와! 도서관 탈출에 성공했어!
          <br />
          다음부턴 큐싱 예방을 철저히
          <br />
          할 수 있도록 노력해야지~!!
      
        </Pannel>
      </div>
    </div>
  );
}
