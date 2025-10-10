import '../style.css';

export default function Pannel({ children, onButtonClick, buttonText }) {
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
        <h3 style={{ whiteSpace: 'pre-line' }}>{children}</h3>
      </div>
      <button onClick={onButtonClick}>{buttonText}</button>
    </div>
  );
}
