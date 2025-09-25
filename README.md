# Air Logistics R&R - Sistema de Preinspección

## 📋 Descripción

Sistema web progresivo (PWA) para la gestión de formularios de preinspección de vehículos de Air Logistics R&R. Permite realizar inspecciones previas a la marcha para motocicletas, vehículos propios y vehículos de terceros, con capacidad de funcionamiento offline y sincronización automática.

## ✨ Características Principales

- **📱 PWA (Progressive Web App)**: Funciona como aplicación nativa en dispositivos móviles
- **🔄 Modo Offline**: Almacenamiento local y sincronización automática cuando hay conexión
- **📸 Captura de Imágenes**: Compresión automática de fotos para optimizar almacenamiento
- **📋 Múltiples Formularios**:
  - Inspección de motocicletas
  - Inspección de vehículos propios
  - Inspección de vehículos de terceros
- **🎨 Interfaz Moderna**: Diseño responsive con componentes de Bootstrap
- **⚡ Tiempo Real**: Indicador de estado de conexión
- **🔒 Validación Robusta**: Sistema de mapeo de campos para evitar errores SQL

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Framework principal
- **Vite** - Build tool y servidor de desarrollo
- **React Router** - Navegación SPA
- **Bootstrap 5** - Framework CSS
- **Tabler Icons** - Iconografía
- **SweetAlert2** - Alertas y notificaciones
- **Browser Image Compression** - Optimización de imágenes

### Backend (Integración)
- **PHP** - API REST
- **MySQL** - Base de datos
- **PDO** - Conexión a base de datos

## 📦 Instalación

### Prerrequisitos
- Node.js 16+ 
- npm o yarn
- Servidor web con PHP 7.4+
- MySQL 5.7+

### Configuración del Frontend

```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]
cd AirPreinspection

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con la URL del backend

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

### Configuración del Backend

1. **Base de Datos**: Crear las siguientes tablas:
   - `preInspectionMotorcycles`
   - `preInspectionVehicles` 
   - `preInspectionThirdParty`

2. **Archivos PHP**: Configurar los endpoints en el servidor:
   - `createMoto.php`
   - `createVehicle.php`
   - `createVehicleTerceros.php`

## 🚀 Uso

### Flujo de Trabajo

1. **Selección de Tipo**: El usuario elige el tipo de vehículo a inspeccionar
2. **Formulario**: Completa los datos requeridos y toma fotografías
3. **Validación**: El sistema valida campos obligatorios
4. **Envío**: 
   - **Online**: Envío inmediato al servidor
   - **Offline**: Almacenamiento local para sincronización posterior
5. **Confirmación**: Notificación de éxito o error

### Campos de Inspección

#### Motocicletas
- Información del conductor y vehículo
- Estado de elementos de seguridad
- Documentación y equipamiento
- Fotografías de verificación

#### Vehículos Propios
- Datos del conductor y vehículo
- Inspección visual completa
- Verificación de fluidos y sistemas
- Documentación fotográfica

#### Vehículos de Terceros
- Información del conductor
- Estado general del vehículo
- Documentación requerida
- Registro fotográfico

## 📁 Estructura del Proyecto

```
src/
├── assets/          # Imágenes y recursos estáticos
├── components/      # Componentes reutilizables
│   ├── app/
│   ├── footer/
│   ├── inputCustom/
│   └── loading/
├── hooks/           # Custom hooks (useOfflineSync)
├── routers/         # Configuración de rutas
├── store/           # Estado global (Redux Toolkit)
├── utils/           # Utilidades y configuración
└── views/           # Páginas principales
    ├── formInspectionMoto/
    ├── formInspectionVehicle/
    ├── formInspectionThirsParty/
    └── selectDriverType/
```

## 🔧 Configuración

### Variables de Entorno

```env
VITE_API_BASE_URL=http://localhost/api
VITE_APP_NAME="Air Logistics R&R"
```

### Personalización

- **Estilos**: Modificar archivos CSS en cada componente
- **Logos**: Reemplazar imágenes en `src/assets/`
- **Campos**: Ajustar formularios según necesidades específicas

## 🐛 Solución de Problemas

### Errores Comunes

1. **Error SQL en producción**: 
   - Verificar mapeo de campos en cada formulario
   - Confirmar estructura de base de datos

2. **Imágenes no se cargan**:
   - Verificar permisos de carpeta en servidor
   - Confirmar configuración de upload en PHP

3. **Modo offline no funciona**:
   - Verificar Service Worker
   - Confirmar almacenamiento local del navegador

## 📱 PWA Features

- **Instalable**: Se puede instalar como app nativa
- **Offline First**: Funciona sin conexión a internet
- **Responsive**: Adaptado para móviles y tablets
- **Fast Loading**: Carga rápida con cache strategies

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 Licencia

Este proyecto es propiedad de Air Logistics R&R. Todos los derechos reservados.

## 📞 Soporte

Para soporte técnico o consultas:
- Email: [email de soporte]
- Teléfono: [número de contacto]

---

**Desarrollado para Air Logistics R&R** 🚛✈️
