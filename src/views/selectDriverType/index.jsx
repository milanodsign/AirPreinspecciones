import React, { useState } from 'react';
import styles from './styles.module.css';
import logo from '../../assets/logo_md.png';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { BASE_URL } from '../../utils/customURL';
import { IconMotorbike, IconTruck, IconWifi, IconWifiOff } from '@tabler/icons-react';
import Footer from '../../components/footer';
import { useNavigate } from 'react-router-dom';
const MySwal = withReactContent(Swal);

const SelectDriverType = () => {
  const [selectType, setSelectType] = useState(true);
  const navigate = useNavigate();

  const handleLink = (value) => {
    switch (value) {
      case 'camion':
        navigate('/VehicleInspection');
        break;

      case 'terceros':
        navigate('/ThirsPartyInspection');
        break;

      case 'moto':
        navigate('/MotoInspection');
        break;

      default:
        break;
    }
  };

  return (
    <>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.logoSection}>
              <img src={logo} alt="Air Logistics R&R" className={styles.logo} />
              <div className={styles.titleSection}>
                <h1>Air Logistics R&R</h1>
                <p>Sistema de Preinspección Vehicular</p>
              </div>
            </div>
            <div className={styles.connectionStatus}>
              {navigator.onLine ? (
                <div className={styles.statusOnline}>
                  <IconWifi size={20} />
                  <span>Conectado</span>
                </div>
              ) : (
                <div className={styles.statusOffline}>
                  <IconWifiOff size={20} />
                  <span>Sin conexión</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className={styles.welcomeSection}>
          <h2 className={styles.welcomeTitle}>Bienvenido al Sistema de Preinspección</h2>
          <p className={styles.welcomeSubtitle}>Seleccione el tipo de vehículo para iniciar la preinspección:</p>
          
          <div className={styles.vehicleOptions}>
            <div className={`${styles.vehicleCard} ${styles.primary}`} onClick={() => handleLink('camion')}>
              <IconTruck className={styles.vehicleIcon} size={48} />
              <h3 className={styles.vehicleTitle}>Camión Propio</h3>
              <p className={styles.vehicleSubtitle}>Air Logistics R&R</p>
            </div>
            
            <div className={`${styles.vehicleCard} ${styles.success}`} onClick={() => handleLink('terceros')}>
              <IconTruck className={styles.vehicleIcon} size={48} />
              <h3 className={styles.vehicleTitle}>Camión Tercero</h3>
              <p className={styles.vehicleSubtitle}>Vehículo externo</p>
            </div>
            
            <div className={`${styles.vehicleCard} ${styles.warning}`} onClick={() => handleLink('moto')}>
              <IconMotorbike className={styles.vehicleIcon} size={48} />
              <h3 className={styles.vehicleTitle}>Motocicleta</h3>
              <p className={styles.vehicleSubtitle}>Air Logistics R&R</p>
            </div>
          </div>
        </div>
      </div>
      <Footer selectType={selectType} />
    </>
  );
};

export default SelectDriverType;
