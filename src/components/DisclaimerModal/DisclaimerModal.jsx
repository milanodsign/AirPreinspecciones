import React, { useState } from 'react';
import imageCompression from 'browser-image-compression';
import styles from './DisclaimerModal.module.css';

const DisclaimerModal = ({ isOpen, onClose, onAccept }) => {
  const [showCamera, setShowCamera] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAccept = () => {
    setShowCamera(true);
  };

  const handlePhotoCapture = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setIsLoading(true);

      const compressionOptions = {
        maxSizeMB: 0.35,
        maxWidthOrHeight: 1024,
        useWebWorker: true,
      };

      let processedFile = file;
      try {
        processedFile = await imageCompression(file, compressionOptions);
      } catch (error) {
        console.warn('No se pudo comprimir la foto de evidencia, se enviará el archivo original.', error);
      }

      setPhoto(processedFile);

      try {
        await onAccept(processedFile);
        handleClose();
      } catch (error) {
        console.error('Error al procesar la foto de evidencia:', error);
        setIsLoading(false);
      }
    }
  };

  const handleClose = () => {
    setShowCamera(false);
    setPhoto(null);
    setIsLoading(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        {!showCamera ? (
          <>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Declaración de Responsabilidad</h3>
            </div>
            <div className={styles.modalBody}>
              <p className={styles.disclaimerText}>
                Para finalizar la pre inspección debes capturar una fotografía tipo selfie usando la cámara frontal, donde seas claramente identificable.
              </p>
              <p className={styles.disclaimerText}>
                Al aceptar, certifico que soy responsable de la información reportada y entiendo que, si no tomo la selfie solicitada, la pre inspección no será tomada en cuenta.
              </p>
            </div>
            <div className={styles.modalFooter}>
              <button 
                type="button" 
                className={styles.cancelButton}
                onClick={handleClose}
              >
                Cancelar
              </button>
              <button 
                type="button" 
                className={styles.acceptButton}
                onClick={handleAccept}
              >
                Aceptar
              </button>
            </div>
          </>
        ) : (
          <>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>Capturar Foto de Evidencia</h3>
            </div>
            <div className={styles.modalBody}>
              <p className={styles.instructionText}>
                Toma una selfie de evidencia usando la cámara frontal para validar tu identidad y concluir el proceso.
              </p>
              <p className={styles.instructionText}>
                Si omites esta captura, la pre inspección quedará inválida y será descartada.
              </p>
              <div className={styles.cameraContainer}>
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  onChange={handlePhotoCapture}
                  className={styles.cameraInput}
                  id="cameraInput"
                  disabled={isLoading}
                  autoFocus
                />
                <label htmlFor="cameraInput" className={styles.cameraLabel}>
                  {isLoading ? (
                    <div className={styles.loadingSpinner}>
                      <div className={styles.spinner}></div>
                      <span>Procesando foto...</span>
                    </div>
                  ) : (
                    <>
                      <div className={styles.cameraIcon}>📷</div>
                      <span>Tomar Foto</span>
                    </>
                  )}
                </label>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button 
                type="button" 
                className={styles.cancelButton}
                onClick={handleClose}
                disabled={isLoading}
              >
                Cancelar
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DisclaimerModal;
