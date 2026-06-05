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
import DisclaimerModal from '../../components/DisclaimerModal/DisclaimerModal';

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
    // Filtros de validación inicial
    estadoAnimoOptimo: '',
    declaracionSinSustancias: false,
    // Campos del formulario principal
    driverName: '',
    documentType: '',
    documentNumber: '',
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
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);
  const [evidencePhoto, setEvidencePhoto] = useState(null);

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

  const handleClose = () => {
    // Cerrar el modal inmediatamente sin esperar la API
    setShowModal(false);
    // Registrar el click en segundo plano solo si hay un id válido
    if (lastRecord && lastRecord.id) {
      fetch(`${BASE_URL}/v1/roadSafety/index.php?action=clicks&id=${lastRecord.id}`, {
        method: 'GET',
        signal: AbortSignal.timeout(5000),
      }).catch(() => {}); // Silenciar errores — no bloquea el cierre
    }
  };

  const formKey = (key) => {
    switch (key) {
      case 'driverName':
        return 'Nombre del Conductor';
      case 'documentType':
        return 'Tipo de Documento';
      case 'documentNumber':
        return 'Número de Documento';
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

  // Funciones para validar filtros iniciales
  const areFiltersValid = () => {
    return formData.estadoAnimoOptimo === 'SI' && formData.declaracionSinSustancias === true;
  };

  const areFiltersAnswered = () => {
    return formData.estadoAnimoOptimo !== '' || formData.declaracionSinSustancias === true;
  };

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
    
    // Validar filtros primero
    if (areFiltersAnswered() && !areFiltersValid()) {
      if (formData.estadoAnimoOptimo !== 'SI') {
        newErrors.estadoAnimoOptimo = 'Debe seleccionar "SÍ" para continuar.';
      }
      if (!formData.declaracionSinSustancias) {
        newErrors.declaracionSinSustancias = 'Debe aceptar la declaración para continuar.';
      }
      return newErrors; // Solo retornar errores de filtros si no son válidos
    }
    
    // Si los filtros no son válidos, no validar el resto del formulario
    if (areFiltersAnswered() && !areFiltersValid()) {
      return newErrors;
    }
    
    // Campos de archivo que deben ser validados de manera especial
    const fileFields = ['picMileage', 'internalPic', 'gateClosePic', 'picFrontLights', 'picToolBatteryBox', 'picTiresWheels', 'picFuelTank', 'picCoolantTank', 'picOilLevel'];
    // Excluir filtros de la validación general
    const excludeFields = ['estadoAnimoOptimo', 'declaracionSinSustancias'];
    
    Object.keys(formData).forEach((key) => {
      if (excludeFields.includes(key)) return; // Saltar filtros
      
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

    // Abrir modal de disclaimer
    setShowDisclaimerModal(true);
  };

  const handleDisclaimerAccept = async (photo) => {
    setEvidencePhoto(photo);
    await submitFormData(photo);
  };

  const submitFormData = async (photo) => {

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
      documentType: 'documentType',
      documentNumber: 'documentNumber',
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
      observations: 'observations',
      estadoAnimoOptimo: 'estadoAnimoOptimo',
      declaracionSinSustancias: 'declaracionSinSustancias'
    };
    
    // Solo enviamos los campos que están mapeados (que el backend espera)
    Object.keys(fieldMapping).forEach((frontendKey) => {
      const backendKey = fieldMapping[frontendKey];
      const value = formData[frontendKey] || '';
      formDataPost.append(backendKey, value);
    });
    
    // Agregar foto de evidencia
    if (photo) {
      formDataPost.append('fotoEvidencia', photo);
    }
    
    // Agregar driverID como campo vacío ya que el backend lo requiere
    // formDataPost.append('driverID', '');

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
      estadoAnimoOptimo: '',
      declaracionSinSustancias: false,
    });
    setErrors({});
  };

  const handleLink = () => {
    navigate('/');
  };

  const handleDocLookup = async () => {
    const docNumber = formData.documentNumber.trim();
    if (!docNumber) return;
    try {
      const response = await fetch(`${BASE_URL}/v1/dispatches/preInspection/getDriverByDoc.php?docNumber=${encodeURIComponent(docNumber)}`);
      const result = await response.json();
      if (result.status === 'success') {
        setFormData((prev) => ({
          ...prev,
          driverName: result.data.driverName,
          documentType: result.data.documentType,
        }));
      }
    } catch (error) {
      console.error('Error buscando conductor:', error);
    }
  };

  const handlePlateLookup = async () => {
    const plate = formData.licensePlate.trim().toUpperCase();
    if (!plate) return;
    try {
      const response = await fetch(`${BASE_URL}/v1/dispatches/preInspection/getVehicleByPlate.php?plate=${encodeURIComponent(plate)}`);
      const result = await response.json();
      if (result.status === 'success' && result.data.vehicleType) {
        setFormData((prev) => ({
          ...prev,
          vehicleType: result.data.vehicleType,
        }));
      }
    } catch (error) {
      console.error('Error buscando vehículo:', error);
    }
  };

  const renderInput = (label, name, type = 'text', options = null, enabled = true, placeholder = '', onBlurFn = null, colSize = '4') => {
    const isDisabled = !enabled;
    return (
      <div className={`col-md-${colSize} ${styles.inputGroup}`}>
        <label htmlFor={name} className={styles.inputLabel}>{label}</label>
        {type === 'file' ? (
          <div className={styles.fileInputWrapper}>
            <input 
              className={`form-control ${styles.enhancedInput}`} 
              type={type} 
              name={name} 
              onChange={handleInput} 
              disabled={isDisabled}
              id={name}
              style={{ display: 'none' }}
              accept="image/*"
              capture="environment"
            />
            <label htmlFor={name} className={`${styles.fileInputLabel} ${isDisabled ? styles.disabled : ''}`}>
              <IconCamera size={20} />
              {formData[name] ? formData[name].name || 'Archivo seleccionado' : 'Seleccionar archivo'}
            </label>
          </div>
        ) : options ? (
          <select className={`form-control ${styles.enhancedInput}`} name={name} value={formData[name]} onChange={handleInput} disabled={isDisabled}>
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
            onBlur={onBlurFn || undefined}
            disabled={isDisabled}
            placeholder={placeholder}
          />
        )}
        {errors[name] && <span className={styles.error} dangerouslySetInnerHTML={{ __html: errors[name] }} />}
      </div>
    );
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
          {/* Sección de Filtros de Validación Inicial */}
          <div className={`${styles.formSection} ${styles.filterSection}`}>
            <h3 className={styles.sectionTitle}>
              <IconClipboardCheck className={styles.sectionIcon} size={24} />
              Filtros de Validación Inicial
            </h3>
            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>De acuerdo a su estado de ánimo se encuentra en óptimas condiciones para el manejo del vehículo</label>
                <select 
                  className={`form-control ${styles.enhancedInput}`} 
                  name="estadoAnimoOptimo" 
                  value={formData.estadoAnimoOptimo} 
                  onChange={handleInput}
                >
                  <option value="">Selecciona una opción</option>
                  <option value="SI">SÍ</option>
                  <option value="NO">NO</option>
                </select>
                {errors.estadoAnimoOptimo && <span className={styles.error}>{errors.estadoAnimoOptimo}</span>}
              </div>
            </div>
            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="declaracionSinSustancias"
                    checked={formData.declaracionSinSustancias}
                    onChange={(e) => handleInput({ target: { name: 'declaracionSinSustancias', value: e.target.checked } })}
                    className={styles.checkbox}
                  />
                  DECLARO QUE REALIZARÉ MIS FUNCIONES COMO CONDUCTOR DE VEHÍCULO SIN ESTAR BAJO EFECTO DE ALCOHOL Y/O SUSTANCIAS PSICOACTIVAS
                </label>
                {errors.declaracionSinSustancias && <span className={styles.error}>{errors.declaracionSinSustancias}</span>}
              </div>
            </div>
            {areFiltersAnswered() && !areFiltersValid() && (
              <div className={styles.warningMessage}>
                ⚠️ Debe responder correctamente los filtros de validación para continuar con el formulario.
              </div>
            )}
          </div>

          {/* Sección de Información del Conductor */}
          <div className={`${styles.formSection} ${!areFiltersValid() && areFiltersAnswered() ? styles.disabled : ''}`}>
            <h3 className={styles.sectionTitle}>
              <IconUser className={styles.sectionIcon} size={24} />
              Información del Conductor
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Número de Documento', 'documentNumber', 'text', null, areFiltersValid(), 'Número de Documento', handleDocLookup)}
              {renderInput('Tipo de Documento', 'documentType', 'text', null, false, '')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Nombre del Conductor', 'driverName', 'text', null, false, '', null, '12')}
            </div>
          </div>

          {/* Sección de Información del Vehículo */}
          <div className={`${styles.formSection} ${!areFiltersValid() && areFiltersAnswered() ? styles.disabled : ''}`}>
            <h3 className={styles.sectionTitle}>
              <IconCar className={styles.sectionIcon} size={24} />
              Información del Vehículo
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Placa del vehículo', 'licensePlate', 'text', null, areFiltersValid(), 'abc123', handlePlateLookup)}
              {renderInput('Tipo de vehículo', 'vehicleType', 'text', null, false, '')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Ciudad', 'city', 'text', null, areFiltersValid(), 'Bogotá', null, '6')}
              {renderInput('Kilometraje', 'mileage', 'text', null, areFiltersValid(), '000000', null, '6')}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto de Kilometraje', 'picMileage', 'file', null, areFiltersValid())}
            </div>
          </div>

          {/* Sección de Inspección Visual */}
          <div className={`${styles.formSection} ${!areFiltersValid() && areFiltersAnswered() ? styles.disabled : ''}`}>
            <h3 className={styles.sectionTitle}>
              <IconCamera className={styles.sectionIcon} size={24} />
              Inspección Visual
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Fotos interior de cabina', 'internalPic', 'file', null, areFiltersValid())}
              {renderInput('Foto de puertas cerradas y bloqueadas', 'gateClosePic', 'file', null, areFiltersValid())}
              {renderInput('Estado cierre de puertas', 'statusGateClose', 'select', ['BUENO', 'MALO'], areFiltersValid())}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto de luces delanteras', 'picFrontLights', 'file', null, areFiltersValid())}
              {renderInput('Foto de caja de herramientas y batería', 'picToolBatteryBox', 'file', null, areFiltersValid())}
              {renderInput('Foto de llantas/rines', 'picTiresWheels', 'file', null, areFiltersValid())}
            </div>
          </div>

          {/* Sección de Inspección Mecánica */}
          <div className={`${styles.formSection} ${!areFiltersValid() && areFiltersAnswered() ? styles.disabled : ''}`}>
            <h3 className={styles.sectionTitle}>
              <IconSettings className={styles.sectionIcon} size={24} />
              Inspección Mecánica
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Estado del filtro de aire', 'statusAirFilter', 'select', ['BUENO', 'MALO'], areFiltersValid())}
              {renderInput('Foto del tanque de combustible', 'picFuelTank', 'file', null, areFiltersValid())}
              {renderInput('Foto del tanque de refrigerante', 'picCoolantTank', 'file', null, areFiltersValid())}
            </div>
            <div className={styles.inputRow}>
              {renderInput('Foto del nivel de aceite del motor', 'picOilLevel', 'file', null, areFiltersValid())}
              {renderInput('Fuga de Aceite', 'oilLeak', 'select', ['Si', 'No'], areFiltersValid())}
              {renderInput('Fuga de Aire', 'airLeak', 'select', ['Si', 'No'], areFiltersValid())}
            </div>
          </div>

          {/* Sección de Observaciones */}
          <div className={`${styles.formSection} ${!areFiltersValid() && areFiltersAnswered() ? styles.disabled : ''}`}>
            <h3 className={styles.sectionTitle}>
              <IconClipboardCheck className={styles.sectionIcon} size={24} />
              Observaciones
            </h3>
            <div className={styles.inputRow}>
              {renderInput('Observaciones', 'observations', 'text', null, areFiltersValid())}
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
      
      {/* Modal de Disclaimer */}
      <DisclaimerModal 
        isOpen={showDisclaimerModal}
        onClose={() => setShowDisclaimerModal(false)}
        onAccept={handleDisclaimerAccept}
      />
    </>
  );
};

export default FormVehicle;
