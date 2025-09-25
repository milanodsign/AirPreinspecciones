import React, { useState, useEffect } from 'react';
import logo from '../../assets/logo_md.png';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import imageCompression from 'browser-image-compression';
import { BASE_URL } from '../../utils/customURL';
import Footer from '../../components/footer';
import { useNavigate } from 'react-router-dom';
import { IconChevronLeft, IconClearAll, IconSend, IconWifiOff, IconWifi, IconUser, IconCar, IconCamera, IconSettings, IconClipboardCheck } from '@tabler/icons-react';
import styles from './styles.module.css';
import { Modal, Button } from 'react-bootstrap';
import useOfflineSync from '../../hooks/useOfflineSync';

const MySwal = withReactContent(Swal);

const FormInspectionThirsParty = () => {
  const { isOnline, addPendingSubmission, requestNotificationPermission } = useOfflineSync();
  
  // Calcular progreso del formulario
  const calculateProgress = () => {
    const totalFields = Object.keys(formData).length;
    const filledFields = Object.values(formData).filter(value => 
      value !== null && value !== undefined && value !== ''
    ).length;
    return Math.round((filledFields / totalFields) * 100);
  };
  
  useEffect(() => {
    document.title = 'AirSystem R&R - Preinspección de Vehículos (Terceros)';
    requestNotificationPermission();
  }, []);

  const [formData, setFormData] = useState({
    driverName: '',
    email: '',
    licensePlate: '',
    imgDocument: null,
    vehicleType: '',
    mileage: '',
    picMileage: null,
    interiorPic: null,
    picDoorsClose: null,
    statusDoorsClose: '',
    picBumper: null,
    picToolsBox: null,
    picTiresWheels: null,
    statusAirFilter: '',
    picOilTank: null,
    picCoolingTank: null,
    picOilLevel: null,
  });

  const [lastRecord, setLastRecord] = useState([]);
  const [showModal, setShowModal] = useState(true);

  const getLastRecord = async () => {
    try {
      const response = await fetch(`${BASE_URL}/v1/roadSafety/index.php?action=getLastRecord`, {
        method: 'GET',
      });
      const result = await response.json();
      if (response.ok) {
        setLastRecord(result.data);
      } else {
        console.error('Error fetching data:', result.message);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    getLastRecord();
  }, []);

  const handleClose = async () => {
    try {
      const response = await fetch(`${BASE_URL}/v1/roadSafety/index.php?action=clicks&id=${lastRecord.id}`, {
        method: 'GET',
      });
      const result = await response.json();
      if (response.ok) {
        console.log(result.message);
        setShowModal(false);
      } else {
        console.error('Error updating click:', result.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const formKey = (key) => {
    switch (key) {
      case 'driverName':
        return 'Nombre del Conductor';
      case 'email':
        return 'Correo Electrónico';
      case 'licensePlate':
        return 'Placa del Vehículo';
      case 'imgDocument':
        return 'Foto del Documento de Identidad';
      case 'vehicleType':
        return 'Tipo de Vehículo';
      case 'interiorPic':
        return 'Fotos del Interior de la Cabina';
      case 'picDoorsClose':
        return 'Foto de Puertas Cerradas y Bloqueadas';
      case 'statusDoorsClose':
        return 'Estado de Puertas Cerradas y Bloqueadas';
      case 'picBumper':
        return 'Foto del Parachoques';
      case 'picToolsBox':
        return 'Foto de la Caja de Herramientas';
      case 'picTiresWheels':
        return 'Foto de Llantas y Ruedas';
      case 'statusAirFilter':
        return 'Estado del Filtro de Aire';
      case 'picOilTank':
        return 'Foto del Tanque de Aceite';
      case 'picCoolingTank':
        return 'Foto del Tanque de Refrigerante';
      case 'picOilLevel':
        return 'Foto del Nivel de Aceite';
      default:
        return key; // Devuelve la clave si no está en el caso
    }
  };

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleInput = async (e) => {
    const { name, value, files } = e.target;

    if (files && files.length > 0) {
      const imageFile = files[0];
      if (imageFile) {
        try {
          const compressedFile = await imageCompression(imageFile, {
            maxSizeMB: 1,
            maxWidthOrHeight: 1920,
            useWebWorker: true,
          });
          setFormData({
            ...formData,
            [name]: compressedFile,
          });
        } catch (error) {
          console.error(error);
          // En caso de error, mantener el archivo original
          setFormData({
            ...formData,
            [name]: imageFile,
          });
        }
      }
    } else if (e.target.type !== 'file') {
      setFormData({
        ...formData,
        [name]: value,
      });
    }

    setErrors({
      ...errors,
      [name]: null,
    });
  };

  const validateForm = () => {
    const newErrors = {};
    // Campos de archivo que deben ser validados de manera especial
    const fileFields = ['imgDocument', 'picMileage', 'interiorPic', 'picDoorsClose', 'picBumper', 'picToolsBox', 'picTiresWheels', 'picOilTank', 'picCoolingTank', 'picOilLevel'];
    
    Object.keys(formData).forEach((key) => {
      if (fileFields.includes(key)) {
        // Para campos de archivo, verificar si es null o undefined
        if (formData[key] === null || formData[key] === undefined) {
          newErrors[key] = `El campo <b>${formKey(key)}</b> es obligatorio.`;
        }
      } else {
        // Para otros campos, usar la validación normal
        if (!formData[key]) {
          newErrors[key] = `El campo <b>${formKey(key)}</b> es obligatorio.`;
        }
      }
    });
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      const errorListHtml = Object.values(validationErrors)
        .map((msg) => `<span>${msg}</span>`)
        .join('');

      MySwal.fire({
        confirmButtonColor: '#c13989',
        title: <strong>¡Error!</strong>,
        html: <div className={styles.errorList} dangerouslySetInnerHTML={{ __html: errorListHtml }} />, // Render HTML
        icon: 'error',
        confirmButtonText: 'Aceptar',
      });
      return;
    }

    // Si no hay conexión, guardar para envío posterior
    if (!isOnline) {
      const submissionId = addPendingSubmission(
        formData,
        '/v1/dispatches/preInspection/createVehicleTerceros.php',
        'Terceros'
      );

      MySwal.fire({
        confirmButtonColor: '#c13989',
        title: <strong>Sin Conexión</strong>,
        html: (
          <i>
            No hay conexión a internet. La preinspección se ha guardado localmente y se enviará automáticamente cuando se restaure la conexión.
          </i>
        ),
        icon: 'warning',
        confirmButtonText: 'Aceptar',
      }).then((res) => {
        if (res.isConfirmed) {
          handleReset();
          navigate('/');
        }
      });
      return;
    }

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    MySwal.fire({
      title: 'Estamos Procesando la información',
      text: 'Por favor, espera...',
      allowOutsideClick: false,
      allowEscapeKey: false,
      icon: 'info',
      showConfirmButton: false,
      didOpen: () => {
        MySwal.showLoading();
      },
    });

    try {
      const response = await fetch(`${BASE_URL}/v1/dispatches/preInspection/createVehicleTerceros.php`, {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        MySwal.close();
        MySwal.fire({
          confirmButtonColor: '#c13989',
          title: <strong>¡Buen Trabajo!</strong>,
          html: <i>La Preinspección fue enviada satisfactoriamente.</i>,
          icon: 'success',
          confirmButtonText: 'Aceptar',
        }).then((res) => {
          if (res.isConfirmed) {
            navigate('/');
          }
        });
        handleReset();
      } else {
        MySwal.close();
        MySwal.fire({
          confirmButtonColor: '#c13989',
          title: <strong>¡Error!</strong>,
          html: <i>Error al enviar el formulario</i>,
          icon: 'error',
          confirmButtonText: 'Aceptar',
        }).then((res) => {
          if (res.isConfirmed) {
            location.reload();
          }
        });
      }
    } catch (error) {
      // En caso de error de red, guardar para envío posterior
      const submissionId = addPendingSubmission(
        formData,
        '/v1/dispatches/preInspection/createVehicleTerceros.php',
        'Terceros'
      );

      MySwal.close();
      MySwal.fire({
        confirmButtonColor: '#c13989',
        title: <strong>Problema de Conexión</strong>,
        html: (
          <i>
            Hay problemas con la conexión. La preinspección se ha guardado localmente y se enviará automáticamente cuando se restaure la conexión.
          </i>
        ),
        icon: 'warning',
        confirmButtonText: 'Aceptar',
      }).then((res) => {
        if (res.isConfirmed) {
          handleReset();
          navigate('/');
        }
      });
    }
  };

  const handleReset = () => {
    setFormData({
      driverName: '',
      email: '',
      licensePlate: '',
      imgDocument: null,
      vehicleType: '',
      interiorPic: null,
      picDoorsClose: null,
      statusDoorsClose: '',
      picBumper: null,
      picToolsBox: null,
      picTiresWheels: null,
      statusAirFilter: '',
      picOilTank: null,
      picCoolingTank: null,
      picOilLevel: null,
    });
    setErrors({});
  };

  const renderInput = (label, name, type = 'text', options = null, disabled = false, placeholder = '') => (
    <div className={styles.enhancedInput}>
      <label htmlFor={name}>{label}</label>
      {type === 'file' ? (
        <div className={styles.fileInputWrapper}>
          <input 
            className={styles.fileInput} 
            type={type} 
            name={name} 
            onChange={handleInput} 
            disabled={disabled}
            id={name}
          />
          <label 
            htmlFor={name} 
            className={`${styles.fileInputLabel} ${formData[name] ? styles.hasFile : ''}`}
          >
            <IconCamera size={20} />
            {formData[name] ? `Archivo seleccionado: ${formData[name].name || 'Imagen'}` : 'Seleccionar imagen'}
          </label>
        </div>
      ) : options ? (
        <select 
          name={name} 
          value={formData[name]} 
          onChange={handleInput} 
          disabled={disabled}
          id={name}
        >
          <option value="">Selecciona una opción</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleInput}
          disabled={disabled}
          placeholder={placeholder}
          id={name}
        />
      )}
      {errors[name] && <span className={styles.error} dangerouslySetInnerHTML={{ __html: errors[name] }} />}
    </div>
  );

  const handleLink = () => {
    navigate('/');
  };

  return (
    <>
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Seguridad Vial</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Asegúrate de que lastRecord.imgURL esté disponible */}
          {lastRecord && lastRecord.imgURL && (
            <img
              src={`${BASE_URL}${lastRecord.imgURL}`}
              alt="Imagen del Registro"
              className="img-fluid"
              loading="lazy"
            />
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.logoSection}>
              <img src={logo} alt="Air Logistics R&R" className={styles.logo} />
              <div className={styles.titleSection}>
                <h1>Air Logistics R&R</h1>
                <p>Inspección Previa a la Marcha del Vehículo</p>
              </div>
            </div>
            <div className={styles.connectionStatus}>
              {isOnline ? (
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

        {/* Título del Formulario */}
        <div className={styles.formTitle}>
          <h2>GL-FO-018 INSPECCIÓN PREVIA A LA MARCHA DEL VEHÍCULO (TERCEROS)</h2>
        </div>
        
        {/* Indicador de Progreso */}
        <div className={styles.progressIndicator}>
          <div 
            className={styles.progressBar} 
            style={{ width: `${calculateProgress()}%` }}
          ></div>
        </div>
        <div style={{ textAlign: 'center', marginBottom: '20px', color: '#6c757d', fontSize: '14px' }}>
          Progreso del formulario: {calculateProgress()}% completado
        </div>
        
        <form onSubmit={handleSubmit}>
          {/* Sección de Información del Conductor */}
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>
              <IconUser className={styles.sectionIcon} size={24} />
              Información del Conductor
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Nombre del Conductor', 'driverName', 'text', null, false, 'Nombre del Conductor')}
              {renderInput('Correo electrónico', 'email', 'email', null, false, 'correo@correo.com')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto delantera del documento de identidad', 'imgDocument', 'file')}
            </div>
          </div>

          {/* Sección de Información del Vehículo */}
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>
              <IconCar className={styles.sectionIcon} size={24} />
              Información del Vehículo
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Placa del vehículo', 'licensePlate', 'text', null, false, 'abc123')}
              {renderInput('Tipo de vehículo', 'vehicleType', 'select', [
                'CARRY',
                'NHR',
                'TURBO',
                'SENCILLO',
                'TRACTOCAMION',
              ])}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Kilometraje', 'mileage', 'text', null, false, '000000')}
              {renderInput('Foto de Kilometraje', 'picMileage', 'file')}
            </div>
          </div>

          {/* Sección de Inspección Visual */}
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>
              <IconCamera className={styles.sectionIcon} size={24} />
              Inspección Visual
            </h3>
            <div className={styles.inputRow}>
              {renderInput(
                'Fotos interior de cabina completa donde se evidencie el piso y techo',
                'interiorPic',
                'file',
              )}
              {renderInput('Foto de puertas cerradas y bloqueadas', 'picDoorsClose', 'file')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Estado de puertas cerradas y bloqueadas', 'statusDoorsClose', 'select', [
                'Buenas',
                'Malas',
              ])}
              {renderInput('Foto del parachoques', 'picBumper', 'file')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto de la caja de herramientas', 'picToolsBox', 'file')}
              {renderInput('Foto de llantas y ruedas', 'picTiresWheels', 'file')}
            </div>
          </div>

          {/* Sección de Inspección Mecánica */}
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>
              <IconSettings className={styles.sectionIcon} size={24} />
              Inspección Mecánica
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Estado del filtro de aire', 'statusAirFilter', 'select', ['Bueno', 'Malo'])}
              {renderInput('Foto del tanque de combustible', 'picOilTank', 'file')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto del tanque de refrigerante', 'picCoolingTank', 'file')}
              {renderInput('Foto del nivel de aceite', 'picOilLevel', 'file')}
            </div>
          </div>

          {/* Botones de Acción */}
          <div className={styles.buttonGroup}>
            <button type="button" className={styles.backButton} onClick={handleLink}>
              <IconChevronLeft size={20} /> Regresar
            </button>
            <button type="submit" className={styles.primaryButton}>
              <IconSend size={20} /> Enviar Preinspección
            </button>
            <button type="button" className={styles.secondaryButton} onClick={handleReset}>
              <IconClearAll size={20} /> Limpiar Formulario
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default FormInspectionThirsParty;
