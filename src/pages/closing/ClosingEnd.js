import { useNavigate } from 'react-router-dom';
import '../../style.css';
import Pannel from '../../components/Pannel';
import BG from '../../assets/stage5.png'; 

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
        justifyContent: 'flex-end', backgroundColor: 'rgba(0, 0, 0, 0.4)'
      }}>
        <Pannel buttonText="시험기간 화이팅!" onButtonClick={() => navigate('/credit')}>

          와! 도서관 탈출에 성공했어!
          <br />

          <br />
          다음부턴 큐싱 예방을 철저히
          <br />
          할 수 있도록 노력해야지~!!
      
        </Pannel>
      </div>
    </div>
  );
}
