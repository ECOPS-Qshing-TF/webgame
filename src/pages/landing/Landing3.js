import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { motion } from 'framer-motion';

import '../../style.css';

export default function Landing3() {
  const navigate = useNavigate();

  useEffect(() => {
    // 2초 후에 /landing1 페이지로 자동 이동
    const timer = setTimeout(() => {
      navigate('/landing/landing4');
    }, 2000);

    // 컴포넌트 언마운트 시 타이머 정리
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div
      // 처음 나타날 때
      initial={{ opacity: 0 }}
      // 화면에 보일 때
      animate={{ opacity: 1 }}
      // 사라질 때
      exit={{ opacity: 0 }}
      // 전환 속도
      transition={{ duration: 0.8 }}
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
        color: 'white',
        fontSize: '24px',
      }}
    >
      <div
        style={{
          height: '100%',
          width: '100%',
          backgroundColor: '#000000',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#71727a',
        }}
      >
        <h2 style={{ color: 'red' }}>찰칵 !</h2>
      </div>
    </motion.div>
  );
}
