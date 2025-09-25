import React, { useState, useEffect } from 'react';
import styles from './styles.module.css';
import logo from '../../assets/logo_md.png';
import imageCompression from 'browser-image-compression';
import useOfflineSync from '../../hooks/useOfflineSync';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { BASE_URL } from '../../utils/customURL';
import { useNavigate } from 'react-router-dom';
import { IconChevronLeft, IconClearAll, IconSend, IconWifiOff, IconWifi, IconUser, IconCar, IconCamera, IconSettings, IconClipboardCheck } from '@tabler/icons-react';
import Footer from '../../components/footer';
import { Modal, Button } from 'react-bootstrap';

const MySwal = withReactContent(Swal);

const FormVehicle = () => {
  const { isOnline, addPendingSubmission, requestNotificationPermission } = useOfflineSync();
  
  // Calcular progreso del formulario
  const calculateProgress = () => {
    const totalFields = Object.keys(formData).length;
    const filledFields = Object.values(formData).filter(value => 
      value !== null && value !== undefined && value !== ''
    ).length;
    return Math.round((filledFields / totalFields) * 100);
  };
  
  const [formData, setFormData] = useState({
    driverName: '',
    licensePlate: '',
    city: '',
    vehicleType: '',
    picMileage: null,
    mileage: '',
    internalPic: null,
    gateClosePic: null,
    statusGateClose: '',
    picFrontLights: null,
    picToolBatteryBox: null,
    picTiresWheels: null,
    statusAirFilter: '',
    picFuelTank: null,
    picCoolantTank: null,
    picOilLevel: null,
    oilLeak: '',
    airLeak: '',
    observations: '',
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
    document.title = 'AirSystem R&R - Preinspección de Vehículos';
    getLastRecord();
    requestNotificationPermission();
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
      case 'licensePlate':
        return 'Placa del Vehículo';
      case 'picMileage':
        return 'Foto del Kilometraje';
      case 'mileage':
        return 'Kilometraje';
      case 'internalPic':
        return 'Foto Interior';
      case 'gateClosePic':
        return 'Foto de Puertas Cerradas';
      case 'statusGateClose':
        return 'Estado de Puertas Cerradas';
      case 'picFrontLights':
        return 'Foto de Luces Frontales';
      case 'picToolBatteryBox':
        return 'Foto de Caja de Herramientas';
      case 'picTiresWheels':
        return 'Foto de Llantas y Ruedas';
      case 'statusAirFilter':
        return 'Estado del Filtro de Aire';
      case 'picFuelTank':
        return 'Foto del Tanque de Combustible';
      case 'picCoolantTank':
        return 'Foto del Tanque de Refrigerante';
      case 'picOilLevel':
        return 'Foto del Nivel de Aceite';
      case 'oilLeak':
        return 'Fugas de Aceite';
      case 'airLeak':
        return 'Fugas de Aire';
      case 'observations':
        return 'Observaciones';
      default:
        return key; // Devuelve la clave si no está en el caso
    }
  };

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleInput = async (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      const file = files[0];
      if (file) {
        const options = {
          maxSizeMB: 0.25,
          maxWidthOrHeight: 768,
          useWebWorker: true,
        };
        try {
          const compressedFile = await imageCompression(file, options);
          setFormData({ ...formData, [name]: compressedFile });
        } catch (error) {
          console.error('Error al comprimir la imagen:', error);
          // En caso de error, mantener el archivo original
          setFormData({ ...formData, [name]: file });
        }
      }
    } else if (e.target.type !== 'file') {
      setFormData({ ...formData, [name]: value });
    }
    setErrors({ ...errors, [name]: null });
  };

  const validateForm = () => {
    const newErrors = {};
    // Campos de archivo que deben ser validados de manera especial
    const fileFields = ['picMileage', 'internalPic', 'gateClosePic', 'picFrontLights', 'picToolBatteryBox', 'picTiresWheels', 'picFuelTank', 'picCoolantTank', 'picOilLevel'];
    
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

    // Verificar si estamos offline
    if (!isOnline) {
      // Guardar en almacenamiento local
      addPendingSubmission({
        type: 'vehicle',
        data: formData,
        timestamp: new Date().toISOString()
      });
      
      MySwal.fire({
        confirmButtonColor: '#c13989',
        title: <strong>Sin Conexión</strong>,
        html: <i>Tu preinspección se ha guardado localmente y se enviará automáticamente cuando recuperes la conexión.</i>,
        icon: 'info',
        confirmButtonText: 'Aceptar',
      }).then((res) => {
        if (res.isConfirmed) {
          handleReset();
          navigate('/');
        }
      });
      return;
    }

    const formDataPost = new FormData();
    
    // Mapeo de campos del frontend al backend
    // Solo enviamos los campos que el backend espera
    // NOTA: 'city' y 'vehicleType' NO están en el backend, por eso no se incluyen
    const fieldMapping = {
      driverName: 'driverName',
      licensePlate: 'licensePlate',
      picMileage: 'picMileage',
      mileage: 'mileage',
      internalPic: 'internalPic',
      gateClosePic: 'gateClosePic',
      statusGateClose: 'statusGateClose',
      picFrontLights: 'picFrontLights',
      picToolBatteryBox: 'picToolBatteryBox',
      picTiresWheels: 'picTiresWheels',
      statusAirFilter: 'statusAirFilter',
      picFuelTank: 'picFuelTank',
      picCoolantTank: 'picCoolantTank',
      picOilLevel: 'picOilLevel',
      oilLeak: 'oilLeak',
      airLeak: 'airLeak',
      observations: 'observations'
    };
    
    // Solo enviamos los campos que están mapeados (que el backend espera)
    Object.keys(fieldMapping).forEach((frontendKey) => {
      const backendKey = fieldMapping[frontendKey];
      const value = formData[frontendKey] || '';
      formDataPost.append(backendKey, value);
    });
    
    // Agregar driverID como campo vacío ya que el backend lo requiere
    formDataPost.append('driverID', '');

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
      const response = await fetch(`${BASE_URL}/v1/dispatches/preInspection/createVehicle.php`, {
        method: 'POST',
        body: formDataPost,
      });
      const result = await response.json();
      MySwal.close();
      if (result.status === 'success') {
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
        MySwal.fire({
          confirmButtonColor: '#c13989',
          title: <strong>¡Error!</strong>,
          html: <i>Error al enviar el formulario: {result.message}</i>,
          icon: 'error',
          confirmButtonText: 'Aceptar',
        }).then((res) => {
          if (res.isConfirmed) {
            location.reload();
          }
        });
      }
    } catch (error) {
      MySwal.close();
      
      // Guardar en almacenamiento local en caso de error de red
      addPendingSubmission({
        type: 'vehicle',
        data: formData,
        timestamp: new Date().toISOString()
      });
      
      MySwal.fire({
        confirmButtonColor: '#c13989',
        title: <strong>Problema de Conexión</strong>,
        html: (
          <i>
            No se pudo enviar la preinspección debido a problemas de red. Se ha guardado localmente y se enviará automáticamente cuando se restablezca la conexión.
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
      licensePlate: '',
      picMileage: null,
      mileage: '',
      internalPic: null,
      gateClosePic: null,
      statusGateClose: '',
      picFrontLights: null,
      picToolBatteryBox: null,
      picTiresWheels: null,
      statusAirFilter: '',
      picFuelTank: null,
      picCoolantTank: null,
      picOilLevel: null,
      oilLeak: '',
      airLeak: '',
      observations: '',
    });
    setErrors({});
  };

  const renderInput = (label, name, type = 'text', options = null, disabled = false, placeholder = '') => (
    <div className={`col-md-4 ${styles.inputGroup}`}>
      <label htmlFor={name} className={styles.inputLabel}>{label}</label>
      {type === 'file' ? (
        <div className={styles.fileInputWrapper}>
          <input 
            className={`form-control ${styles.enhancedInput}`} 
            type={type} 
            name={name} 
            onChange={handleInput} 
            disabled={disabled}
            id={name}
            style={{ display: 'none' }}
          />
          <label htmlFor={name} className={styles.fileInputLabel}>
            <IconCamera size={20} />
            {formData[name] ? formData[name].name || 'Archivo seleccionado' : 'Seleccionar archivo'}
          </label>
        </div>
      ) : options ? (
        <select className={`form-control ${styles.enhancedInput}`} name={name} value={formData[name]} onChange={handleInput} disabled={disabled}>
          <option value="">Selecciona una opción</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          className={`form-control ${styles.enhancedInput}`}
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleInput}
          disabled={disabled}
          placeholder={placeholder}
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
          <h2>GL-FO-019 INSPECCIÓN PREVIA A LA MARCHA DEL VEHÍCULO (AIR LOGISTICS R&R)</h2>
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
              {renderInput('Ciudad', 'city', 'text', null, false, 'Bogotá')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Kilometraje', 'mileage', 'text', null, false, '000000')}
              {renderInput('Tipo de vehículo', 'vehicleType', 'select', [
                'CARRY',
                'NHR',
                'TURBO',
                'SENCILLO',
                'TRACTOCAMION',
              ])}
            </div>
            <div className={styles.inputRow}>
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
              {renderInput('Fotos interior de cabina', 'internalPic', 'file')}
              {renderInput('Foto de puertas cerradas y bloqueadas', 'gateClosePic', 'file')}
              {renderInput('Estado cierre de puertas', 'statusGateClose', 'select', ['BUENO', 'MALO'])}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto de luces delanteras', 'picFrontLights', 'file')}
              {renderInput('Foto de caja de herramientas y batería', 'picToolBatteryBox', 'file')}
              {renderInput('Foto de llantas/rines', 'picTiresWheels', 'file')}
            </div>
          </div>

          {/* Sección de Inspección Mecánica */}
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>
              <IconSettings className={styles.sectionIcon} size={24} />
              Inspección Mecánica
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Estado del filtro de aire', 'statusAirFilter', 'select', ['BUENO', 'MALO'])}
              {renderInput('Foto del tanque de combustible', 'picFuelTank', 'file')}
              {renderInput('Foto del tanque de refrigerante', 'picCoolantTank', 'file')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto del nivel de aceite del motor', 'picOilLevel', 'file')}
              {renderInput('Fuga de Aceite', 'oilLeak', 'select', ['Si', 'No'])}
              {renderInput('Fuga de Aire', 'airLeak', 'select', ['Si', 'No'])}
            </div>
          </div>

          {/* Sección de Observaciones */}
          <div className={styles.formSection}>
            <h3 className={styles.sectionTitle}>
              <IconClipboardCheck className={styles.sectionIcon} size={24} />
              Observaciones
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Observaciones', 'observations')}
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

export default FormVehicle;
