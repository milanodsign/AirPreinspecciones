import { useState, useEffect, useCallback } from 'react';
import { BASE_URL } from '../utils/customURL';

const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingSubmissions, setPendingSubmissions] = useState([]);

  // Detectar cambios en el estado de la conexión
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      processPendingSubmissions();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Cargar envíos pendientes del localStorage al inicializar
    loadPendingSubmissions();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Cargar envíos pendientes del localStorage
  const loadPendingSubmissions = () => {
    try {
      const stored = localStorage.getItem('pendingInspections');
      if (stored) {
        const pending = JSON.parse(stored);
        setPendingSubmissions(pending);
      }
    } catch (error) {
      console.error('Error loading pending submissions:', error);
    }
  };

  // Guardar envíos pendientes en localStorage
  const savePendingSubmissions = (submissions) => {
    try {
      localStorage.setItem('pendingInspections', JSON.stringify(submissions));
      setPendingSubmissions(submissions);
    } catch (error) {
      console.error('Error saving pending submissions:', error);
    }
  };

  // Agregar un nuevo envío pendiente
  const addPendingSubmission = useCallback((formData, endpoint, formType) => {
    const submission = {
      id: Date.now().toString(),
      formData,
      endpoint,
      formType,
      timestamp: new Date().toISOString(),
      attempts: 0
    };

    const updated = [...pendingSubmissions, submission];
    savePendingSubmissions(updated);

    return submission.id;
  }, [pendingSubmissions]);

  // Procesar envíos pendientes cuando se restaure la conexión
  const processPendingSubmissions = async () => {
    if (pendingSubmissions.length === 0) return;

    const successful = [];
    const failed = [];

    for (const submission of pendingSubmissions) {
      try {
        const data = new FormData();
        
        // Convertir los datos del formulario a FormData
        for (const key in submission.formData) {
          data.append(key, submission.formData[key]);
        }

        const response = await fetch(`${BASE_URL}${submission.endpoint}`, {
          method: 'POST',
          body: data,
        });

        if (response.ok) {
          successful.push(submission.id);
          console.log(`Formulario ${submission.formType} enviado exitosamente (ID: ${submission.id})`);
        } else {
          submission.attempts += 1;
          if (submission.attempts < 3) {
            failed.push(submission);
          }
        }
      } catch (error) {
        console.error(`Error enviando formulario ${submission.id}:`, error);
        submission.attempts += 1;
        if (submission.attempts < 3) {
          failed.push(submission);
        }
      }
    }

    // Actualizar la lista de envíos pendientes
    savePendingSubmissions(failed);

    // Mostrar notificación si se enviaron formularios
    if (successful.length > 0) {
      showSyncNotification(successful.length);
    }
  };

  // Mostrar notificación de sincronización
  const showSyncNotification = (count) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Formularios sincronizados', {
        body: `Se enviaron ${count} formulario(s) pendiente(s) automáticamente.`,
        icon: '/favicon.ico'
      });
    }
  };

  // Solicitar permisos de notificación
  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  // Limpiar envíos pendientes (para uso manual si es necesario)
  const clearPendingSubmissions = () => {
    localStorage.removeItem('pendingInspections');
    setPendingSubmissions([]);
  };

  return {
    isOnline,
    pendingSubmissions,
    addPendingSubmission,
    processPendingSubmissions,
    clearPendingSubmissions,
    requestNotificationPermission
  };
};

export default useOfflineSync;