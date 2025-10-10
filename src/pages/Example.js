import '../style.css';
import Pannel from '../components/Pannel';
import ProgressBar from '../components/ProgressBar';

export default function Example() {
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
          justifyContent: 'space-between',
        }}
      >
        <ProgressBar />
        <Pannel />
      </div>
    </div>
  );
}
