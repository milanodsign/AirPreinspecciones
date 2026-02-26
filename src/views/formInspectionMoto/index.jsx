import React, { useState, useEffect } from 'react';
import styles from './styles.module.css';
import logo from '../../assets/logo_md.png';
import imageCompression from 'browser-image-compression';
import useOfflineSync from '../../hooks/useOfflineSync';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { BASE_URL } from '../../utils/customURL';
import { useNavigate } from 'react-router-dom';
import {
  IconChevronLeft,
  IconClearAll,
  IconSend,
  IconWifiOff,
  IconWifi,
  IconUser,
  IconCar,
  IconCamera,
  IconSettings,
  IconClipboardCheck,
} from '@tabler/icons-react';
import Footer from '../../components/footer';
import { Modal, Button } from 'react-bootstrap';
import DisclaimerModal from '../../components/DisclaimerModal/DisclaimerModal';

const MySwal = withReactContent(Swal);

const FormMoto = () => {
  const { isOnline, addPendingSubmission, requestNotificationPermission } = useOfflineSync();

  // Calcular progreso del formulario
  const calculateProgress = () => {
    const totalFields = Object.keys(formData).length;
    const filledFields = Object.values(formData).filter(
      (value) => value !== null && value !== undefined && value !== '',
    ).length;
    return Math.round((filledFields / totalFields) * 100);
  };

  const [formData, setFormData] = useState({
    // Filtros de validación inicial
    estadoAnimoOptimo: '',
    declaracionSinSustancias: false,
    // Datos del formulario
    nombreConductor: '',
    tipoDocumento: '',
    cedulaConductor: '',
    placa: '',
    marca: '',
    modelo: '',
    color: '',
    cilindraje: '',
    numeroMotor: '',
    numeroChasis: '',
    kilometraje: '',
    conditionMotorcycle: '',
    estadoLlantas: '',
    espejosLaterales: '',
    funcionamientoLuces: '',
    luzTrasera: '',
    fugaAceite: '',
    indicadorCombustible: '',
    funcionaPito: '',
    mantenimientoFreno: '',
    observaciones: '',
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
    document.title = 'AirSystem R&R - Preinspección de Motocicletas';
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
      case 'tipoDocumento':
        return 'Tipo de Documento';
      case 'cedulaConductor':
        return 'Número de Documento';
      case 'licensePlate':
        return 'Placa del Vehículo';
      case 'city':
        return 'Ciudad';
      case 'mileage':
        return 'Kilometraje';
      case 'conditionMotorcycle':
        return 'Estado de la Moto';
      case 'tireCondition':
        return 'Estado de las Llantas';
      case 'conditionSideMirrors':
        return 'Estado de los Espejos Laterales';
      case 'lowHighBeamStatus':
        return 'Funcionamiento de Luces altas y Bajas';
      case 'rearStopStatus':
        return 'Luz trasera (Stop Freno)';
      case 'oilLeak':
        return 'Fugas de Aceite';
      case 'fuelGaugeStatus':
        return 'Estado Indicador Combustible';
      case 'hornStatus':
        return 'Estado de la Bocina';
      case 'brakeMaintenance':
        return 'Mantenimiento de Frenos';
      case 'newFound':
        return 'Observaciones';
      default:
        return key; // Devuelve la clave si no está en el caso
    }
  };

  const [errors, setErrors] = useState({});

  // Funciones de validación de filtros
  const areFiltersValid = () => {
    return formData.estadoAnimoOptimo === 'SI' && formData.declaracionSinSustancias === true;
  };

  const areFiltersAnswered = () => {
    return formData.estadoAnimoOptimo !== '' || formData.declaracionSinSustancias === true;
  };

  const navigate = useNavigate();

  const handleInputChange = async (e) => {
    const { name, value, files } = e.target;
    if (files) {
      const file = files[0];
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
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
    setErrors({ ...errors, [name]: null });
  };

  const validateForm = () => {
    const newErrors = {};

    // Validar filtros primero
    if (!formData.estadoAnimoOptimo) {
      newErrors.estadoAnimoOptimo = 'Debe responder si se encuentra en óptimas condiciones para el manejo.';
    }
    if (!formData.declaracionSinSustancias) {
      newErrors.declaracionSinSustancias = 'Debe aceptar la declaración sobre sustancias psicoactivas.';
    }

    // Si los filtros no son válidos, no continuar con otras validaciones
    if (!areFiltersValid() && areFiltersAnswered()) {
      return newErrors;
    }

    // Validar otros campos solo si los filtros son válidos
    if (areFiltersValid()) {
      Object.keys(formData).forEach((key) => {
        // Excluir los filtros de la validación general
        if (key !== 'estadoAnimoOptimo' && key !== 'declaracionSinSustancias') {
          if (!formData[key]) {
            newErrors[key] = `El campo <b>${formKey(key)}</b> es obligatorio.`;
          }
        }
      });
    }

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
        type: 'moto',
        data: formData,
        timestamp: new Date().toISOString(),
      });

      MySwal.fire({
        confirmButtonColor: '#c13989',
        title: <strong>Sin Conexión</strong>,
        html: (
          <i>Tu preinspección se ha guardado localmente y se enviará automáticamente cuando recuperes la conexión.</i>
        ),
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

    // Mapeo de campos del frontend (español) al backend (inglés)
    // Solo enviamos los campos que el backend espera
    const fieldMapping = {
      nombreConductor: 'driverName',
      cedulaConductor: 'documentNumber',
      tipoDocumento: 'documentType',
      placa: 'licensePlate',
      marca: 'city', // El backend usa 'city' para la marca
      kilometraje: 'mileage',
      conditionMotorcycle: 'conditionMotorcycle',
      estadoLlantas: 'tireCondition',
      espejosLaterales: 'conditionSideMirrors',
      funcionamientoLuces: 'lowHighBeamStatus',
      luzTrasera: 'rearStopStatus',
      fugaAceite: 'oilLeak',
      indicadorCombustible: 'fuelGaugeStatus',
      funcionaPito: 'hornStatus',
      mantenimientoFreno: 'brakeMaintenance',
      observaciones: 'newFound',
      estadoAnimoOptimo: 'estadoAnimoOptimo',
      declaracionSinSustancias: 'declaracionSinSustancias',
    };

    // Solo enviamos los campos que están mapeados (que el backend espera)
    Object.keys(fieldMapping).forEach((frontendKey) => {
      const backendKey = fieldMapping[frontendKey];
      const value = formData[frontendKey] || '';
      formDataPost.append(backendKey, value);
    });

    // Agregar foto de evidencia si existe
    if (photo) {
      formDataPost.append('fotoEvidencia', photo);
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
      const response = await fetch(`${BASE_URL}/v1/dispatches/preInspection/createMoto.php`, {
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
        type: 'moto',
        data: formData,
        timestamp: new Date().toISOString(),
      });

      MySwal.fire({
        confirmButtonColor: '#c13989',
        title: <strong>Problema de Conexión</strong>,
        html: (
          <i>
            No se pudo enviar la preinspección debido a problemas de red. Se ha guardado localmente y se enviará
            automáticamente cuando se restablezca la conexión.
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
      nombreConductor: '',
      cedulaConductor: '',
      licenciaConductor: '',
      categoriaLicencia: '',
      placa: '',
      marca: '',
      modelo: '',
      color: '',
      cilindraje: '',
      numeroMotor: '',
      numeroChasis: '',
      kilometraje: '',
      conditionMotorcycle: '',
      estadoLlantas: '',
      espejosLaterales: '',
      funcionamientoLuces: '',
      luzTrasera: '',
      fugaAceite: '',
      indicadorCombustible: '',
      funcionaPito: '',
      mantenimientoFreno: '',
      observaciones: '',
      estadoAnimoOptimo: '',
      declaracionSinSustancias: false,
    });
    setErrors({});
  };

  const handleLink = () => {
    navigate('/');
  };

  const renderInput = (type, name, label, value, onChange, required = false, options = [], enabled = true) => {
    const isDisabled = !enabled;
    const inputClass = `${styles.enhancedInput} ${required ? styles.required : ''} ${errors[name] ? styles.error : ''} ${isDisabled ? styles.disabled : ''}`;

    return (
      <div className={inputClass}>
        <label htmlFor={name}>{label}</label>
        {type === 'file' ? (
          <div className={styles.fileInputWrapper}>
            <input
              type="file"
              id={name}
              name={name}
              onChange={onChange}
              accept="image/*"
              capture="environment"
              disabled={isDisabled}
            />
            <label
              htmlFor={name}
              className={`${styles.fileInputLabel} ${value ? styles.hasFile : ''} ${isDisabled ? styles.disabled : ''}`}
            >
              <IconCamera size={20} style={{ marginRight: '8px' }} />
              {value ? value.name || 'Archivo seleccionado' : 'Seleccionar imagen'}
            </label>
          </div>
        ) : type === 'select' ? (
          <select
            id={name}
            name={name}
            value={value || ''}
            onChange={onChange}
            required={required}
            disabled={isDisabled}
          >
            {options.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : type === 'textarea' ? (
          <textarea
            id={name}
            name={name}
            value={value || ''}
            onChange={onChange}
            required={required}
            rows={4}
            disabled={isDisabled}
          />
        ) : (
          <input
            type={type}
            id={name}
            name={name}
            value={value || ''}
            onChange={onChange}
            required={required}
            disabled={isDisabled}
          />
        )}
        {errors[name] && <div className={styles.errorMessage}>{errors[name]}</div>}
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
                <p>Inspección Previa a la Marcha de Motocicletas</p>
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
        <div className={styles.formTitle} style={{ textAlign: 'left' }}>
          <h2>GL-FO-017 INSPECCIÓN PREVIA A LA MARCHA DE LAS MOTOS (GECOLSA)</h2>
        </div>

        {/* Indicador de Progreso */}
        <div className={styles.progressIndicator}>
          <div className={styles.progressBar} style={{ width: `${calculateProgress()}%` }}></div>
        </div>
        <div style={{ textAlign: 'center', marginBottom: '20px', color: '#6c757d', fontSize: '14px' }}>
          Progreso del formulario: {calculateProgress()}% completado
        </div>

        <form onSubmit={handleSubmit}>
          {/* Filtros de Validación Inicial */}
          <div className={`${styles.formSection} ${styles.filterSection}`}>
            <h4 className={styles.sectionTitle}>
              <IconClipboardCheck size={20} style={{ marginRight: '8px' }} />
              Validación Inicial
            </h4>
            <div className={styles.validate}>
              {renderInput(
                'select',
                'estadoAnimoOptimo',
                'De acuerdo a su estado de ánimo se encuentra en óptimas condiciones para el manejo del vehículo',
                formData.estadoAnimoOptimo,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'SI', label: 'SÍ' },
                  { value: 'NO', label: 'NO' },
                ],
              )}
            </div>
            <div className={styles.checkboxRow}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="declaracionSinSustancias"
                  checked={formData.declaracionSinSustancias}
                  onChange={(e) => setFormData({ ...formData, declaracionSinSustancias: e.target.checked })}
                  className={styles.checkbox}
                />
                DECLARO QUE REALIZARÉ MIS FUNCIONES COMO CONDUCTOR DE VEHÍCULO SIN ESTAR BAJO EFECTO DE ALCOHOL Y/O
                SUSTANCIAS PSICOACTIVAS
              </label>
            </div>
            {!areFiltersValid() && areFiltersAnswered() && (
              <div className={styles.warningMessage}>
                ⚠️ Debe estar en óptimas condiciones y aceptar la declaración para continuar con el formulario.
              </div>
            )}
          </div>

          {/* Información del Conductor */}
          <div className={`${styles.formSection} ${!areFiltersValid() ? styles.disabled : ''}`}>
            <h4 className={styles.sectionTitle}>
              <IconUser size={20} style={{ marginRight: '8px' }} />
              Información del Conductor
            </h4>
            <div className={styles.fullWidthInput}>
              {renderInput(
                'text',
                'nombreConductor',
                'Nombre del Conductor',
                formData.nombreConductor,
                handleInputChange,
                true,
                [],
                areFiltersValid(),
              )}
            </div>
            <div className={styles.inputRow}>
              {renderInput(
                'select',
                'tipoDocumento',
                'Tipo de Documento',
                formData.tipoDocumento,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'CC', label: 'Cédula de Ciudadanía' },
                  { value: 'CE', label: 'Cédula de Extranjería' },
                  { value: 'TI', label: 'Tarjeta de Identidad' },
                  { value: 'PAS', label: 'Pasaporte' },
                  { value: 'PEP', label: 'Permiso Especial de Permanencia' },
                  { value: 'PPT', label: 'Permiso por Protección Temporal' },
                ],
                areFiltersValid(),
              )}
              {renderInput(
                'text',
                'cedulaConductor',
                'Número de Documento',
                formData.cedulaConductor,
                handleInputChange,
                true,
                [],
                areFiltersValid(),
              )}
            </div>
          </div>

          {/* Información de la Motocicleta */}
          <div className={`${styles.formSection} ${!areFiltersValid() ? styles.disabled : ''}`}>
            <h4 className={styles.sectionTitle}>
              <IconCar size={20} style={{ marginRight: '8px' }} />
              Información de la Motocicleta
            </h4>
            <div className={styles.inputRow}>
              {renderInput('text', 'placa', 'Placa', formData.placa, handleInputChange, true, [], areFiltersValid())}
              {renderInput('text', 'marca', 'Marca', formData.marca, handleInputChange, true, [], areFiltersValid())}
            </div>
            <div className={styles.inputRow}>
              {renderInput('text', 'modelo', 'Modelo', formData.modelo, handleInputChange, true, [], areFiltersValid())}
              {renderInput('text', 'color', 'Color', formData.color, handleInputChange, true, [], areFiltersValid())}
            </div>
            <div className={styles.inputRow}>
              {renderInput(
                'text',
                'cilindraje',
                'Cilindraje',
                formData.cilindraje,
                handleInputChange,
                true,
                [],
                areFiltersValid(),
              )}
              {renderInput(
                'text',
                'numeroMotor',
                'Número de Motor',
                formData.numeroMotor,
                handleInputChange,
                true,
                [],
                areFiltersValid(),
              )}
            </div>
            <div className={styles.inputRow}>
              {renderInput(
                'text',
                'numeroChasis',
                'Número de Chasis',
                formData.numeroChasis,
                handleInputChange,
                true,
                [],
                areFiltersValid(),
              )}
              {renderInput(
                'number',
                'kilometraje',
                'Kilometraje',
                formData.kilometraje,
                handleInputChange,
                true,
                [],
                areFiltersValid(),
              )}
            </div>
            <div className={styles.inputRow}>
              {renderInput(
                'select',
                'conditionMotorcycle',
                'Estado General de la Motocicleta',
                formData.conditionMotorcycle,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Excelente', label: 'Excelente' },
                  { value: 'Bueno', label: 'Bueno' },
                  { value: 'Regular', label: 'Regular' },
                  { value: 'Malo', label: 'Malo' },
                ],
                areFiltersValid(),
              )}
            </div>
          </div>

          {/* Inspección Visual */}
          <div className={`${styles.formSection} ${!areFiltersValid() ? styles.disabled : ''}`}>
            <h4 className={styles.sectionTitle}>
              <IconClipboardCheck size={20} style={{ marginRight: '8px' }} />
              Inspección Visual
            </h4>
            <div className={styles.inputRow}>
              {renderInput(
                'select',
                'estadoLlantas',
                'Estado de las Llantas',
                formData.estadoLlantas,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Bueno', label: 'Bueno' },
                  { value: 'Regular', label: 'Regular' },
                  { value: 'Malo', label: 'Malo' },
                ],
                areFiltersValid(),
              )}
              {renderInput(
                'select',
                'espejosLaterales',
                'Espejos Laterales',
                formData.espejosLaterales,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Bueno', label: 'Bueno' },
                  { value: 'Regular', label: 'Regular' },
                  { value: 'Malo', label: 'Malo' },
                ],
                areFiltersValid(),
              )}
            </div>
            <div className={styles.inputRow}>
              {renderInput(
                'select',
                'funcionamientoLuces',
                'Funcionamiento de Luces altas y Bajas',
                formData.funcionamientoLuces,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Bueno', label: 'Bueno' },
                  { value: 'Regular', label: 'Regular' },
                  { value: 'Malo', label: 'Malo' },
                ],
                areFiltersValid(),
              )}
              {renderInput(
                'select',
                'luzTrasera',
                'Luz trasera (Stop Freno)',
                formData.luzTrasera,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Bueno', label: 'Bueno' },
                  { value: 'Regular', label: 'Regular' },
                  { value: 'Malo', label: 'Malo' },
                ],
                areFiltersValid(),
              )}
            </div>
          </div>

          {/* Inspección Mecánica */}
          <div className={`${styles.formSection} ${!areFiltersValid() ? styles.disabled : ''}`}>
            <h4 className={styles.sectionTitle}>
              <IconSettings size={20} style={{ marginRight: '8px' }} />
              Inspección Mecánica
            </h4>
            <div className={styles.inputRow}>
              {renderInput(
                'select',
                'fugaAceite',
                'Fuga de Aceite',
                formData.fugaAceite,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Si', label: 'Si' },
                  { value: 'No', label: 'No' },
                ],
                areFiltersValid(),
              )}
              {renderInput(
                'select',
                'indicadorCombustible',
                'Estado Indicador Combustible',
                formData.indicadorCombustible,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Funciona', label: 'Funciona' },
                  { value: 'No Funciona', label: 'No Funciona' },
                ],
                areFiltersValid(),
              )}
            </div>
            <div className={styles.inputRow}>
              {renderInput(
                'select',
                'funcionaPito',
                'Funciona Pito o Bocina',
                formData.funcionaPito,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Funciona', label: 'Funciona' },
                  { value: 'No Funciona', label: 'No Funciona' },
                ],
                areFiltersValid(),
              )}
              {renderInput(
                'select',
                'mantenimientoFreno',
                'Mantenimiento de Frenos',
                formData.mantenimientoFreno,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Bueno', label: 'Bueno' },
                  { value: 'Regular', label: 'Regular' },
                  { value: 'Malo', label: 'Malo' },
                ],
                areFiltersValid(),
              )}
            </div>
          </div>

          {/* Observaciones */}
          <div className={`${styles.formSection} ${!areFiltersValid() ? styles.disabled : ''}`}>
            <h4 className={styles.sectionTitle}>
              <IconClipboardCheck size={20} style={{ marginRight: '8px' }} />
              Observaciones
            </h4>
            <div className={styles.fullWidthInput}>
              {renderInput(
                'select',
                'observaciones',
                'Describa Novedad Encontrada / Observaciones',
                formData.observaciones,
                handleInputChange,
                true,
                [
                  { value: '', label: 'Seleccione...' },
                  { value: 'Cambio de Aceite', label: 'Cambio de Aceite' },
                  { value: 'Mantenimiento de Frenos', label: 'Mantenimiento de Frenos' },
                  { value: 'Cambio de Llantas', label: 'Cambio de Llantas' },
                  {
                    value: 'Cambio de Kit de Mantenimiento o Arreglo de Guayas',
                    label: 'Cambio de Kit de Mantenimiento o Arreglo de Guayas',
                  },
                  { value: 'Ninguna', label: 'Ninguna' },
                ],
                areFiltersValid(),
              )}
            </div>
          </div>

          {/* Botones de acción */}
          <div className={styles.buttonGroup}>
            <button type="button" className={styles.backButton} onClick={handleLink}>
              <IconChevronLeft size={20} style={{ marginRight: '8px' }} />
              Regresar
            </button>
            <button type="submit" className={styles.primaryButton}>
              <IconSend size={20} style={{ marginRight: '8px' }} />
              Enviar Preinspección
            </button>
            <button type="button" className={styles.secondaryButton} onClick={handleReset}>
              <IconClearAll size={20} style={{ marginRight: '8px' }} />
              Limpiar Formulario
            </button>
          </div>
        </form>
      </div>
      <Footer selectType={false} />
      
      {/* Modal de Disclaimer */}
      <DisclaimerModal 
        isOpen={showDisclaimerModal}
        onClose={() => setShowDisclaimerModal(false)}
        onAccept={handleDisclaimerAccept}
      />
    </>
  );
};

export default FormMoto;
