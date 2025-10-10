import '../../style.css';
import Pannel from '../../components/Pannel';

export default function Landing1() {
  return (
    <div
      style={{
        height: '100vh',
        maxWidth: 'calc(100vh * 3 / 4)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}
      >
        <Pannel />
      </div>
    </div>
  );
}
