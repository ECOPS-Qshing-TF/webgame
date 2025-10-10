import '../style.css';

export default function Loading() {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        backgroundColor: '#00462a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#71727a',
      }}
    >
      <h5>로딩 중 . . .</h5>
      <div style={{ color: 'white', margin: '8px', textAlign: 'center' }}>
        <h4>아무 QR이나 스캔했더니</h4>
        <h2>시험기간 공도에 갇혀버렸어 !</h2>
      </div>
      <h5>이화여자대학교 정보보안동아리 ECOPS 제작</h5>
    </div>
  );
}
