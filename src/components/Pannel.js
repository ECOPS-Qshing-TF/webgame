import '../style.css';

export default function Pannel() {
  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: '30px 30px 0 0',
        padding: '24px',
        boxShadow: '0 -4px 4px 0 rgba(0, 0, 0, 0.25)',
      }}
    >
      <div
        style={{
          padding: '16px, 8px',
          marginBottom: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <h6 style={{ marginBottom: '24px', color: '#71727A' }}>공대 벗 :</h6>
        <h3>으아!!! 시험이 일주일 밖에 남지 않았는데 또 졸아버렸어</h3>
      </div>
      <button>정수기로 가자!</button>
    </div>
  );
}
