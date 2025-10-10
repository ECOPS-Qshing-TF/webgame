import '../style.css';

export default function ProgressBar({
  currentStage = 1,
  stageLabels = ['STAGE\n1', 'STAGE\n2', 'STAGE\n3', 'STAGE\n4'],
}) {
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
      {stageLabels.map((label, index) => {
        const stageNumber = index + 1;
        const [title, subtitle] = label.split('\n'); // 줄바꿈(\n)으로 나누기 가능
        const isActive = currentStage === stageNumber;

        return (
          <div
            key={index}
            className={isActive ? 'ellips' : 'ellips-white'}
            style={{
              textAlign: 'center',
            }}
          >
            {title}
            {subtitle && (
              <>
                <br />
                {subtitle}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
