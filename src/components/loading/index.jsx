import styles from './styles.module.css';
import logo from '../../assets/logo_md.png';
import { useEffect, useState } from 'react';
import { Fade, Box } from '@mui/material';
import { IconPackage, IconPlaneDeparture, IconTruck } from '@tabler/icons-react';

const Loading = () => {
  const [show, setShow] = useState(false);

  const animateDot = (elements) => {
    let i = 0;

    const intervalId = setInterval(() => {
      // Restablecer estilos para todos los elementos
      elements.forEach((element) => {
        if (element) {
          element.style.top = '0px';
          element.style.opacity = 0;
        }
      });

      // Establecer estilos para el elemento actual
      if (elements[i]) {
        elements[i].style.top = '0px';
        elements[i].style.opacity = 1;
      }

      i = ++i % elements.length;
    }, 750); // Cambiado a 1000 para que se ejecute cada 1 segundo

    return intervalId; // Devolver el ID del intervalo para limpiarlo más tarde
  };

  const animationDot = () => {
    const dotElements = document.querySelectorAll(`.${styles.dot}`);
    return animateDot(dotElements);
  };

  useEffect(() => {
    const intervalId = animationDot();
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const dotShowTimeout = setTimeout(() => {
      setShow(true);
    }, 500);

    const dotHideTimeout = setTimeout(() => {
      setShow(false);
    }, 5000);

    return () => {
      clearTimeout(dotShowTimeout);
      clearTimeout(dotHideTimeout);
    };
  }, [show]);

  return (
    <Box className={styles.container}>
      <Fade in={show} timeout={1000}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
          }}
        >
          <img src={logo} alt="" style={{ maxWidth: '200px' }} />
          <div className={styles.containerDot}>
            <span className={styles.dot}>
              <IconTruck />
            </span>
            <span className={styles.dot}>
              <IconPackage />
            </span>
            <span className={styles.dot}>
              <IconPlaneDeparture />
            </span>
          </div>
        </div>
      </Fade>
    </Box>
  );
};

export default Loading;
