import '../style.css';

export default function ProgressBar() {
  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: '30px',
        height: '48px',
        padding: '0',
        margin: '48px 24px',
        boxShadow: '0 4px 4px 0 rgba(0, 0, 0, 0.25)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div className="ellips">
        STAGE
        <br />1
      </div>
      <div className="ellips-white">
        STAGE
        <br />2
      </div>
      <div className="ellips-white">
        STAGE
        <br />3
      </div>
      <div className="ellips-white">
        STAGE
        <br />4
      </div>
    </div>
  );
}
