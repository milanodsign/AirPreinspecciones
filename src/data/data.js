import { SvgIcon } from '@mui/material';

export const formDataCreateGuide = [
  {
    sectionTitle: 'Datos del Remitente',
    fields: [
      { label: 'Cliente', type: 'select', name: 'cliente', placeholder: 'Ingrese el cliente' },
      { label: 'Sucursales', type: 'select', name: 'sucursales' },
      {
        label: 'Dirección del Remitente',
        type: 'text',
        name: 'direccionRemitente',
        placeholder: 'Ingrese la dirección',
        disabled: true,
      },
      {
        label: 'Teléfono del Remitente',
        type: 'number',
        name: 'telefonoRemitente',
        placeholder: 'Ingrese el teléfono',
        disabled: true,
      },
      {
        label: 'Agregar Vehículo para Recogída',
        type: 'checkbox',
        options: [
          { name: 'Si', value: true },
          { name: 'No', value: false },
        ],
        name: 'selectOptionsCarRecogida',
        disabled: false,
      },
      {
        label: 'Seleccione Tipo Vehículo para Regogída',
        type: 'selectSencillo',
        options: [
          { name: 'CARRY', value: 140000 },
          { name: 'NHR', value: 200000 },
          { name: 'TURBO', value: 220000 },
          { name: 'SENCILLO', value: 360000 },
        ],
        name: 'selectCarRecogida',
        disabled: true,
      },
    ],
  },
  {
    sectionTitle: 'Datos del Destinatario',
    fields: [
      { label: 'Nombre', type: 'text', name: 'nombreDestinatario', placeholder: 'Ingrese el nombre', disabled: false },
      {
        label: 'Dirección del Destinatario',
        type: 'text',
        name: 'direccionDestinatario',
        placeholder: 'Ingrese la dirección',
        disabled: false,
      },
      {
        label: 'Teléfono del Destinatario',
        type: 'number',
        name: 'telefonoDestinatario',
        placeholder: 'Ingrese el teléfono',
        disabled: false,
      },
      {
        label: 'Agregar Vehículo para Entrega',
        type: 'checkbox',
        options: [
          { name: 'Si', value: true },
          { name: 'No', value: false },
        ],
        name: 'selectOptionsCarEntrega',
        disabled: false,
      },
      {
        label: 'Seleccione Tipo Vehículo para Entrega',
        type: 'selectSencillo',
        options: [
          { name: 'CARRY', value: 140000 },
          { name: 'NHR', value: 200000 },
          { name: 'TURBO', value: 220000 },
          { name: 'SENCILLO', value: 360000 },
        ],
        name: 'selectCarEntrega',
        disabled: true,
      },
    ],
  },
  {
    sectionTitle: 'Datos Envio',
    fields: [
      { label: 'Origen', type: 'select', name: 'origen', placeholder: 'Ingrese el origen', disabled: false },
      { label: 'Destino', type: 'select', name: 'destino', placeholder: 'Ingrese el destino', disabled: false },
      { label: 'Fecha de Creación', type: 'date', name: 'fechaCreacion', disabled: true },
      {
        label: 'Tipo de Servicio',
        type: 'select',
        options: [
          { name: 'Aereo', value: 'aereo' },
          { name: 'Terrestre', value: 'terrestre' },
        ],
        name: 'tipoServicio',
        disabled: false,
      },
      {
        label: 'Valor Declarado',
        type: 'number',
        name: 'valDeclarado',
        placeholder: 'Ingrese el valor declarado',
        disabled: false,
      },
      {
        label: 'Tipo de Carga',
        type: 'select',
        options: [
          { name: 'Carga Seca', value: 'carga seca' },
          { name: 'Cadena de Frío', value: 'cadena de frío' },
        ],
        name: 'tipoCarga',
        disabled: false,
      },
      {
        label: 'Temperatura °C',
        type: 'number',
        name: 'temperatura',
        placeholder: 'Ingrese la temperatura de la carga',
        disabled: true,
      },
    ],
  },
  {
    sectionTitle: 'Datos de Facturación',
    fields: [
      {
        label: 'Mínima',
        type: 'number',
        name: 'minima',
        placeholder: 'Ingrese el valor de la mínima',
        disabled: false,
      },
      {
        label: 'Kg. Adicional',
        type: 'number',
        name: 'kgAdicional',
        placeholder: 'Ingrese el valor de Kg. Adicional',
        disabled: false,
      },
      {
        label: 'Otros Cobros',
        type: 'number',
        name: 'otrosCobros',
        placeholder: 'Ingrese el valor de Otros Cobros',
        disabled: false,
      },
      {
        label: 'Cuota de Manejo a Cobrar',
        type: 'number',
        name: 'cuotaManejo',
        placeholder: 'Ingrese el valor de la Cuota de Manejo',
        disabled: true,
      },
      {
        label: 'Valor Carro Recogída',
        type: 'number',
        name: 'valCarRecogida',
        placeholder: 'Ingrese el valor de Carro de Recogída',
        disabled: true,
      },
      {
        label: 'Valor Carro Entrega',
        type: 'number',
        name: 'valCarEntrega',
        placeholder: 'Ingrese el valor de Carro de Entrega',
        disabled: true,
      },
      {
        label: 'Costo Total a Cobrar CLT',
        type: 'number',
        name: 'costoTotalCobrar',
        placeholder: 'Ingrese el Costo Total a Cobrar CLT',
        disabled: true,
      },
    ],
  },
  {
    sectionTitle: 'Datos Volumétricos',
    fields: [
      { label: 'Cantidad', type: 'number', name: 'cantidad', placeholder: 'Ingrese la cantidad', disabled: false },
      { label: 'Peso', type: 'number', name: 'peso', placeholder: 'Ingrese el peso', disabled: false },
      { label: 'Largo/cm', type: 'number', name: 'largo', placeholder: 'Ingrese el largo', disabled: false },
      { label: 'Ancho/cm', type: 'number', name: 'ancho', placeholder: 'Ingrese el ancho', disabled: false },
      { label: 'Alto/cm', type: 'number', name: 'alto', placeholder: 'Ingrese el alto', disabled: false },
      {
        label: 'Peso Volumétrico',
        type: 'number',
        name: 'pesoVolumetrico',
        placeholder: 'Ingrese el peso volumétrico',
        disabled: true,
      },
    ],
  },
  {
    sectionTitle: 'Contenido del paquete',
    fields: [
      { label: 'Contenido', type: 'textarea', name: 'contenido', placeholder: 'Ingrese el contenido', disabled: true },
    ],
  },
];

export const formDataUserRegister = [
  {
    sectionTitle: 'Datos del Usuario',
    fields: [
      { label: 'Nombre', name: 'name', type: 'text', placeholder: 'Ingrese su nombre' },
      {
        label: 'Tipo de Documento',
        name: 'doctype',
        type: 'select',
        options: [
          { value: 'CC', name: 'Cédula de Ciudadanía' },
          { value: 'CE', name: 'Cédula de Extranjería' },
          { value: 'PS', name: 'Pasaporte' },
          { value: 'PPT', name: 'Permiso por Protección Temporal' },
          { value: 'RUT', name: 'RUT' },
        ],
        placeholder: 'Seleccione',
      },
      { label: 'Número de Documento', name: 'docNumber', type: 'text', placeholder: 'Ingrese su número de documento' },
      { label: 'Dirección', name: 'address', type: 'text', placeholder: 'Ingrese su dirección' },
      { label: 'País', name: 'country', type: 'text', placeholder: 'Ingrese su país', disabled: true },
      { label: 'Ciudad', name: 'origen', type: 'select' },
      { label: 'Teléfono Móvil', name: 'phone', type: 'text', placeholder: 'Ingrese su número de teléfono' },
      { label: 'Correo Electrónico', name: 'email', type: 'text', placeholder: 'Ingrese su correo electrónico' },
      { label: 'Avatar', name: 'avatar', type: 'file' },
      {
        label: 'Tipo de Usuario',
        name: 'userType',
        type: 'select',
        options: [
          { value: 'Super Admin', name: 'Super Admin' },
          { value: 'Analista', name: 'Analista' },
          { value: 'Despachos', name: 'Despachos' },
          { value: 'Control Trafico', name: 'Control Trafico' },
          { value: 'Contabilidad', name: 'Contabilidad' },
          { value: 'Facturación', name: 'Facturación' },
          { value: 'Talento Humano', name: 'Talento Humano' },
          { value: 'Supervisor de Operaciones', name: 'Supervisor de Operaciones' },
          { value: 'Seguridad', name: 'Seguridad' },
        ],
        placeholder: 'Seleccione el tipo de usuario',
      },
    ],
  },
];
export const formDataClientRegister = [
  {
    sectionTitle: 'Datos del Cliente',
    fields: [
      { label: 'Nombre del Cliente', name: 'name', type: 'text', placeholder: 'Ingrese nombre del Cliente' },
      {
        label: 'Tipo de Documento',
        name: 'doctype',
        type: 'select',
        options: [
          { value: 'NIT', name: 'NIT' },
          { value: 'RUT', name: 'RUT' },
        ],
        placeholder: 'Seleccione',
      },
      { label: 'Número de Documento', name: 'docNumber', type: 'text', placeholder: 'Ingrese número de documento' },
      {
        label: 'RUT',
        name: 'rut',
        type: 'file',
        placeholder: 'RUT',
      },
      { label: 'Dirección', name: 'address', type: 'text', placeholder: 'Ingrese dirección' },
      { label: 'País', name: 'country', type: 'text', placeholder: 'Ingrese país', disabled: true },
      { label: 'Ciudad', name: 'origen', type: 'select' },
      { label: 'Teléfono', name: 'phone', type: 'text', placeholder: 'Ingrese número de teléfono' },
      { label: 'Correo Electrónico', name: 'email', type: 'text', placeholder: 'Ingrese correo electrónico' },
      { label: 'Logo de la empresa', name: 'avatar', type: 'file', placeholder: 'Seleccione un archivo' },
      {
        label: 'Tipo de Usuario',
        name: 'userType',
        type: 'text',
        placeholder: 'Seleccione el tipo de usuario',
        disabled: true,
      },
    ],
  },
  {
    sectionTitle: 'Representante Legal',
    fields: [
      {
        label: 'Nombre Representante Legal',
        name: 'RL',
        type: 'text',
        placeholder: 'Ingrese Nombre del Representante Legal',
      },
      {
        label: 'Tipo de Documento',
        name: 'TDRL',
        type: 'select',
        options: [
          { value: 'CC', name: 'Cédula de Ciudadanía' },
          { value: 'CE', name: 'Cédula de Extranjería' },
          { value: 'PS', name: 'Pasaporte' },
          { value: 'PPT', name: 'Permiso por Protección Temporal' },
          { value: 'RUT', name: 'RUT' },
        ],
        placeholder: 'Seleccione',
      },
      { label: 'Número de Documento', name: 'DRL', type: 'text', placeholder: 'Ingrese su número de documento' },
      {
        label: 'Documento Representante Legal',
        name: 'DFRL',
        type: 'file',
        placeholder: 'Adjunte Documento Representante Legal',
      },
    ],
  },
  {
    sectionTitle: 'Documentos y Certificados',
    fields: [
      {
        label: 'Formato GC-FO-001',
        name: 'vsc',
        type: 'file',
        placeholder: 'Visita seguridad cliente GC-FO-001',
      },
      {
        label: 'Cámara de Comercio',
        name: 'cc',
        type: 'file',
        placeholder: 'Cámara de Comercio',
      },
      {
        label: 'Estado Financiero (Año Anterior)',
        name: 'ef',
        type: 'file',
        placeholder: 'Estado Financiero (Año Anterior)',
      },
      {
        label: 'Composición Accionaria',
        name: 'ca',
        type: 'file',
        placeholder: 'Composición Accionaria',
      },
      {
        label: 'Certificación Bancaria',
        name: 'cb',
        type: 'file',
        placeholder: 'Certificación Bancaria',
      },
      {
        label: 'Certificado BASC',
        name: 'basc',
        type: 'file',
        placeholder: 'Certificado BASC',
      },
      {
        label: 'Certificado ISO 28000 - OEA- CTPAT ',
        name: 'iso28000-oea-ctpat',
        type: 'file',
        placeholder: 'Certificado ISO 28000 - OEA- CTPAT ',
      },
      {
        label: 'Acuerdo de Seguridad Asociados de Negocio ',
        name: 'asan',
        type: 'file',
        placeholder: 'Acuerdo de seguridad asociados de negocio ',
      },
      {
        label: ' Formato GC-FO-004 ',
        name: 'gcfo-004',
        type: 'file',
        placeholder: ' Formato GC-FO-004 ',
      },
      {
        label: 'Formato GC-FO-005',
        name: 'gcfo-005',
        type: 'file',
        placeholder: 'Formato GC-FO-005',
      },
      {
        label: 'Concepto  Financieros ',
        name: 'cf',
        type: 'file',
        placeholder: 'Concepto  financieros ',
      },
      {
        label: 'Estudio de seguridad',
        name: 'es',
        type: 'file',
        placeholder: 'Estudio de seguridad',
      },
    ],
  },
];

export const formDataBranch = [
  {
    sectionTitle: 'Datos del Cliente',
    fields: [
      { label: 'Cliente', name: 'cliente', type: 'select', placeholder: 'Ingrese nombre del cliente' },
      {
        label: 'Nombre de la Sucursal',
        name: 'branchName',
        type: 'text',
        placeholder: 'Ingrese nombre de la sucursal',
      },
      { label: 'Dirección', name: 'branchAddress', type: 'text', placeholder: 'Ingrese dirección' },
      { label: 'Teléfono', name: 'branchPhone', type: 'text', placeholder: 'Ingrese número de teléfono' },
    ],
  },
];
export const formDataSupplierRegister = [
  {
    sectionTitle: 'Datos del Proveedor',
    fields: [
      {
        label: 'Nombre del Proveedor',
        name: 'name',
        type: 'text',
        placeholder: 'Ingrese nombre del Proveedor',
        disabled: true,
      },
      {
        label: 'Tipo de Documento',
        name: 'doctype',
        type: 'select',
        options: [
          { value: 'CC', name: 'Cédula de Ciudadanía' },
          { value: 'CE', name: 'Cédula de Extranjería' },
          { value: 'PS', name: 'Pasaporte' },
          { value: 'PPT', name: 'Permiso por Protección Temporal' },
          { value: 'NIT', name: 'NIT' },
          { value: 'RUT', name: 'RUT' },
        ],
        placeholder: 'Seleccione',
        disabled: true,
      },
      {
        label: 'Número de Documento',
        name: 'docNumber',
        type: 'text',
        placeholder: 'Ingrese número de documento',
        disabled: true,
      },
      { label: 'Dirección', name: 'address', type: 'text', placeholder: 'Ingrese dirección', disabled: true },
      { label: 'País', name: 'country', type: 'text', placeholder: 'Ingrese país', disabled: true },
      { label: 'Ciudad', name: 'city', type: 'text', placeholder: 'Ingrese ciudad', disabled: true },
      { label: 'Teléfono', name: 'phone', type: 'text', placeholder: 'Ingrese número de teléfono', disabled: true },
      {
        label: 'Correo Electrónico',
        name: 'email',
        type: 'text',
        placeholder: 'Ingrese correo electrónico',
        disabled: true,
      },
      // { label: 'Contraseña', name: 'password', type: 'password', placeholder: 'Ingrese contraseña', disabled: true },
      { label: 'Avatar', name: 'avatar', type: 'file', placeholder: 'Seleccione un archivo', disabled: true },
      // {
      //   label: 'Tipo de Usuario',
      //   name: 'userType',
      //   type: 'select',
      //   options: [{ value: 'Cliente', name: 'Cliente' }],
      //   placeholder: 'Seleccione el tipo de usuario',
      //   disabled: true,
      // },
    ],
  },
];

export const formDataDriverRegister = [
  {
    sectionTitle: 'Información Personal',
    fields: [
      { label: 'Nombres', name: 'names', type: 'text', placeholder: 'Ingrese sus nombres' },
      { label: 'Primer Apellido', name: 'surname', type: 'text', placeholder: 'Ingrese primer apellido' },
      { label: 'Segundo Apellido', name: 'secondSurname', type: 'text', placeholder: 'Ingrese segundo apellido' },
      {
        label: 'Tipo de Documento de Identidad',
        name: 'docType',
        type: 'select',
        options: [
          { value: 'CC', name: 'Cédula de Ciudadanía' },
          { value: 'CE', name: 'Cédula de Extranjería' },
          { value: 'PS', name: 'Pasaporte' },
          { value: 'PPT', name: 'Permiso por Protección Temporal' },
          { value: 'NIT', name: 'NIT' },
          { value: 'RUT', name: 'RUT' },
        ],
      },
      {
        label: 'Número de Documento de Identidad',
        name: 'docNumber',
        type: 'text',
        placeholder: 'Ingrese el número de documento',
      },
      {
        label: 'Documento de Identidad',
        name: 'ccDocument',
        type: 'file',
        placeholder: 'Adjunte el documento',
      },
      {
        label: 'RUT',
        name: ['rutDocument', 'rutDigit'],
        type: 'rut',
      },
      { label: 'Documento RUT', name: 'rutDocumentFile', type: 'file', placeholder: 'Adjunte el documento' },
      {
        label: '¿El conductor es Motorizado?',
        name: 'motorizado',
        type: 'select',
        options: [
          { value: 'true', name: 'Si' },
          { value: 'false', name: 'No' },
        ],
      },
    ],
  },
  {
    sectionTitle: 'Fotos del Conductor',
    fields: [
      { label: 'Frente', name: 'avatarDriver', type: 'file', placeholder: 'Adjunte el foto dlel conductor' },
      {
        label: 'Perfil Izquierdo',
        name: 'avatarDriverLeft',
        type: 'file',
        placeholder: 'Adjunte el foto dlel conductor',
      },
      {
        label: 'Perfil Derecho',
        name: 'avatarDriverRight',
        type: 'file',
        placeholder: 'Adjunte el foto dlel conductor',
      },
    ],
  },
  {
    sectionTitle: 'Dirección y Contacto',
    fields: [
      { label: 'Dirección', name: 'address', type: 'text', placeholder: 'Ingrese su dirección' },
      { label: 'Ciudad', name: 'origen', type: 'select' },
      { label: 'Teléfono', name: 'phoneNumber', type: 'text', placeholder: 'Ingrese su número de teléfono' },
      { label: 'Correo Electrónico', name: 'email', type: 'text', placeholder: 'Ingrese su correo electrónico' },
      // Otros campos de dirección y contacto
    ],
  },
  {
    sectionTitle: 'Experiencia Laboral 1',
    fields: [
      { label: 'Nombre Empresa', name: 'company1Name', type: 'text', placeholder: 'Ingrese el nombre de la empresa' },

      {
        label: 'Cargo',
        name: 'company1Role',
        type: 'text',
        placeholder: 'Ingrese el cargo que desempeñaba en la empresa',
      },
      {
        label: 'Fecha de ingreso',
        name: 'company1ServiceIni',
        type: 'date',
        placeholder: 'Fecha de ingreso',
      },
      {
        label: 'Fecha de egreso',
        name: 'company1ServiceEgr',
        type: 'date',
        placeholder: 'Fecha de egreso',
      },
      {
        label: 'Persona de Contacto',
        name: 'company1ContactPerson',
        type: 'text',
        placeholder: 'Ingrese la persona de contacto',
      },
      {
        label: 'Teléfono de Contacto',
        name: 'telContact1',
        type: 'tel',
        placeholder: '300 000 00 00',
      },
    ],
  },
  {
    sectionTitle: 'Experiencia Laboral 2',
    fields: [
      { label: 'Nombre Empresa', name: 'company2Name', type: 'text', placeholder: 'Ingrese el nombre de la empresa' },
      {
        label: 'Cargo',
        name: 'company2Role',
        type: 'text',
        placeholder: 'Ingrese el cargo que desempeñaba en la empresa',
      },

      {
        label: 'Fecha de ingreso',
        name: 'company2ServiceIni',
        type: 'date',
        placeholder: 'Fecha de ingreso',
      },
      {
        label: 'Fecha de egreso',
        name: 'company2ServiceEgr',
        type: 'date',
        placeholder: 'Fecha de egreso',
      },
      {
        label: 'Persona de Contacto',
        name: 'company2ContactPerson',
        type: 'text',
        placeholder: 'Ingrese la persona de contacto',
      },
      {
        label: 'Teléfono de Contacto',
        name: 'telContact2',
        type: 'tel',
        placeholder: '300 000 00 00',
      },
    ],
  },
  {
    sectionTitle: 'Referencias Personales',
    fields: [
      {
        label: 'Nombre Referencia 1',
        name: 'reference1Name',
        type: 'text',
        placeholder: 'Ingrese el nombre de la referencia',
      },
      {
        label: 'Relación Referencia 1',
        name: 'reference1Relationship',
        type: 'text',
        placeholder: 'Ingrese la relación con la referencia',
      },
      {
        label: 'Dirección Referencia 1',
        name: 'reference1Address',
        type: 'text',
        placeholder: 'Ingrese la dirección de la referencia',
      },
      {
        label: 'Teléfono Referencia 1',
        name: 'reference1Phone',
        type: 'text',
        placeholder: 'Ingrese el teléfono de la referencia',
      },
      // Otros campos de la primera referencia
      {
        label: 'Nombre Referencia 2',
        name: 'reference2Name',
        type: 'text',
        placeholder: 'Ingrese el nombre de la referencia',
      },
      {
        label: 'Relación Referencia 2',
        name: 'reference2Relationship',
        type: 'text',
        placeholder: 'Ingrese la relación con la referencia',
      },
      {
        label: 'Dirección Referencia 2',
        name: 'reference2Address',
        type: 'text',
        placeholder: 'Ingrese la dirección de la referencia',
      },
      {
        label: 'Teléfono Referencia 2',
        name: 'reference2Phone',
        type: 'text',
        placeholder: 'Ingrese el teléfono de la referencia',
      },
      // Otros campos de la segunda referencia
    ],
  },
  {
    sectionTitle: 'Contacto de Emergencia',
    fields: [
      {
        label: 'Nombres y Apellidos',
        name: 'contactEmergency',
        type: 'text',
        placeholder: 'Ingrese el nombre del contacto de emergencia',
      },
      {
        label: 'Nombres y Apellidos',
        name: 'parentContactEmergency',
        type: 'select',
        options: [
          { value: 'Madre', name: 'Madre' },
          { value: 'Padre', name: 'Padre' },
          { value: 'Herman@', name: 'Herman@' },
          { value: 'Cónyuge ', name: 'Cónyuge' },
          { value: 'Amig@ ', name: 'Amig@' },
        ],
      },
      {
        label: 'Teléfono',
        name: 'phoneContactEmergency',
        type: 'text',
        placeholder: 'Ingrese el número de teléfono del contacto de emergencia',
      },
    ],
  },
  {
    sectionTitle: 'Extintor',
    fields: [
      { label: 'Foto del Extintor', name: 'fExt', type: 'file' },
      { label: 'Fecha de Vencimineto del Extintor', name: 'fvExt', type: 'date' },
    ],
  },
  {
    sectionTitle: 'Documentos y Certificaciones',
    fields: [
      { label: 'Licencia de Conducción', name: 'LC', type: 'text', placeholder: 'Ingrese Licencia de Conducir' },
      {
        label: 'Categoría',
        name: 'CLC',
        type: 'select',
        options: [
          { value: 'A1', name: 'A1' },
          { value: 'A2', name: 'A2' },
          { value: 'B1', name: 'B1' },
          { value: 'B2', name: 'B2' },
          { value: 'B3', name: 'B3' },
          { value: 'C1', name: 'C1' },
          { value: 'C2', name: 'C2' },
          { value: 'C3', name: 'C3' },
        ],
      },
      {
        label: 'Vencimiento Licencia de Conducción',
        name: 'LCExpiration',
        type: 'date',
        placeholder: 'Ingrese la fecha de vencimiento licencia de Conducción',
      },
      {
        label: 'Documento Licencia de Conducción',
        name: 'LCDocument',
        type: 'file',
        placeholder: 'Adjunte Licencia de Conducción',
      },
      {
        label: 'Certificación Bancaria Anticipo',
        name: 'bankingCertificationAnt',
        type: 'file',
        placeholder: 'Adjunte la certificación bancaria anticipo',
      },
      {
        label: 'Certificación Bancaria Saldo',
        name: 'bankingCertificationSal',
        type: 'file',
        placeholder: 'Adjunte la certificación bancaria saldo',
      },
      {
        label: 'Estudio de Seguridad',
        name: 'securityStudy',
        type: 'file',
        placeholder: 'Adjunte el estudio de seguridad',
      },
      {
        label: 'Acuerdo de Seguridad',
        name: 'securityAcuerdo',
        type: 'file',
        placeholder: 'Adjunte el estudio de seguridad',
      },
      {
        label: 'Cuenta con Curso de Manejo de Sustacias Peligrosas',
        name: 'msp',
        type: 'checkbox',
      },
      {
        label: 'Vencimiento Curso de Manejo de Sustacias Peligrosas',
        name: 'mspv',
        type: 'date',
        placeholder: 'Ingrese la fecha de vencimiento curso de manejo de sustacias peligrosas',
        disabled: true,
      },
      {
        label: 'Certificado Manejo de Sustacias Peligrosas',
        name: 'cmsp',
        type: 'file',
        disabled: true,
      },
      {
        label: 'Cuenta con Curso de Manejo Defensivo',
        name: 'md',
        type: 'checkbox',
      },
      {
        label: 'Vencimiento Curso de Manejo Defensivo',
        name: 'mdv',
        type: 'date',
        placeholder: 'Ingrese la fecha de vencimiento curso de manejo defensivo',
        disabled: true,
      },
      {
        label: 'Certificado Manejo Defensivo',
        name: 'cmd',
        type: 'file',
        disabled: true,
      },
      {
        label: 'Cuenta con Curso de Manejo de Alimentos',
        name: 'ma',
        type: 'checkbox',
      },
      {
        label: 'Vencimiento Curso de Manejo de Alimentos',
        name: 'mav',
        type: 'date',
        placeholder: 'Ingrese la fecha de vencimiento curso de manejo de alimentos',
        disabled: true,
      },
      {
        label: 'Certificado Manejo de Alimentos',
        name: 'cma',
        type: 'file',
        disabled: true,
      },
      {
        label: 'Cuenta con Curso Inspección Sanitaria del Vehículo',
        name: 'isv',
        type: 'checkbox',
      },
      {
        label: 'Vencimiento Inspección Sanitaria del Vehículo',
        name: 'isvv',
        type: 'date',
        placeholder: 'Ingrese la fecha de vencimiento Inspección sanitaria del vehículo',
        disabled: true,
      },
      {
        label: 'Certificado Inspección Sanitaria del Vehículo',
        name: 'cisv',
        type: 'file',
        disabled: true,
      },
    ],
  },
];
export const formDataVehicleRegister = [
  {
    sectionTitle: 'Información del Propietario',
    fields: [
      {
        label: 'Nombres y Apellidos',
        name: 'ownerName',
        type: 'text',
        placeholder: 'Ingrese nombre y apellido del propietario',
      },
      {
        label: 'Tipo de Docuemnto',
        name: 'ownerTypeDocument',
        type: 'select',
        options: [
          { value: 'CC', name: 'Cédula de Ciudadanía' },
          { value: 'CE', name: 'Cédula de Extranjería' },
          { value: 'PS', name: 'Pasaporte' },
          { value: 'PPT', name: 'Permiso por Protección Temporal' },
        ],
      },
      {
        label: 'Número de Documento',
        name: 'ownerDocNumber',
        type: 'text',
        placeholder: 'Ingrese el número de documento',
      },
      {
        label: 'Documento de Identidad',
        name: 'ownerDocument',
        type: 'file',
        placeholder: 'Adjunte el documento',
      },
      { label: 'Dirección', name: 'ownerAddress', type: 'text', placeholder: 'Ingrese dirección del propietario' },
      { label: 'Teléfono', name: 'ownerPhone', type: 'text', placeholder: 'Ingrese teléfono del propietario' },
    ],
  },
  {
    sectionTitle: 'Información del Poseedor',
    fields: [
      {
        label: 'Nombres y Apellidos',
        name: 'holderName',
        type: 'text',
        placeholder: 'Ingrese nombre y apellido del poseedor',
      },
      {
        label: 'Tipo de Docuemnto',
        name: 'holderTypeDocument',
        type: 'select',
        options: [
          { value: 'CC', name: 'Cédula de Ciudadanía' },
          { value: 'CE', name: 'Cédula de Extranjería' },
          { value: 'PS', name: 'Pasaporte' },
          { value: 'PPT', name: 'Permiso por Protección Temporal' },
        ],
      },
      {
        label: 'Número de Documento',
        name: 'holderDocNumber',
        type: 'text',
        placeholder: 'Ingrese el número de documento',
      },
      {
        label: 'Documento de Identidad',
        name: 'holderDocument',
        type: 'file',
        placeholder: 'Adjunte el documento',
      },
      { label: 'Dirección', name: 'holderAddress', type: 'text', placeholder: 'Ingrese dirección del posseedor' },
      { label: 'Teléfono', name: 'holderPhone', type: 'text', placeholder: 'Ingrese teléfono del posseedor' },
    ],
  },
  {
    sectionTitle: 'Seleccione Conductor',
    fields: [
      {
        label: 'Seleccione conductor por número de documento de identidad',
        type: 'select',
        name: 'selectDriverID',
        options: [],
      },
    ],
  },
  {
    sectionTitle: 'Pólizas y Documentos',
    fields: [
      {
        label: 'Planilla de Seguridad social',
        name: 'ARL',
        type: 'text',
        placeholder: 'Ingrese información planilla de seguridad social',
      },
      {
        label: 'Vencimiento Planilla de Seguridad social',
        name: 'ARLExpiration',
        type: 'date',
      },
      {
        label: 'Documento Planilla de Seguridad social',
        name: 'ARLDocument',
        type: 'file',
      },
      // Otros campos de pólizas
      { label: 'SOAT', name: 'SOAT', type: 'text', placeholder: 'Ingrese información SOAT' },
      {
        label: 'Vencimiento SOAT',
        name: 'SOATExpiration',
        type: 'date',
      },
      { label: 'Documento SOAT', name: 'SOATDocument', type: 'file' },
      // Otros campos de pólizas
      { label: 'Tecnomecánica', name: 'TM', type: 'text', placeholder: 'Ingrese información TM' },
      {
        label: 'Vencimiento Tecnomecánica',
        name: 'TMExpiration',
        type: 'date',
      },
      {
        label: 'Documento Tecnomecánica',
        name: 'TMDocument',
        type: 'file',
      },
      { label: 'Licencia de Transito', name: 'TP', type: 'text', placeholder: 'Ingrese información TP' },
      {
        label: 'Documento Licencia de Transito',
        name: 'TPDocument',
        type: 'file',
        placeholder: 'Adjunte el documento Licencia de Transito',
      },
    ],
  },
  {
    sectionTitle: 'GPS',
    fields: [
      {
        label: 'Empresa',
        name: 'gpsEmpresa',
        type: 'text',
        placeholder: 'Ingrese nombre de la empresa',
      },
      {
        label: 'Usuario',
        name: 'gpsUser',
        type: 'text',
        placeholder: 'Ingrese usuario',
      },
      {
        label: 'Contraseña',
        name: 'gpsPass',
        type: 'text',
        placeholder: 'Ingrese contraseña',
      },
    ],
  },
  {
    sectionTitle: 'Información del Vehículo',
    fields: [
      {
        label: 'Tipo de Vehículo',
        name: 'vehicleType',
        type: 'select',
        options: [
          { value: 'Camioneta', name: 'Camioneta' },
          { value: 'Camion', name: 'Camion' },
          { value: 'Tractocamion', name: 'Tractocamion' },
          { value: 'Moto', name: 'Moto' },
        ],
      },
      {
        label: 'Descripción',
        name: 'description',
        type: 'select',
        options: [
          { value: 'Carry', name: 'Carry' },
          { value: 'NHR', name: 'NHR' },
          { value: 'Turbo', name: 'Turbo' },
          { value: 'Sencillo', name: 'Sencillo' },
          { value: 'Patineta', name: 'Patineta' },
          { value: 'Mula', name: 'Mula' },
        ],
      },
      { label: 'Marca', name: 'brand', type: 'text', placeholder: 'Ingrese la marca del vehículo' },
      {
        label: 'Linea',
        name: 'vehicleReference',
        type: 'text',
        placeholder: 'Ingrese la linea del vehículo',
      },
      { label: 'Placa', name: 'licensePlate', type: 'text', placeholder: 'Ingrese la placa del vehículo' },
      { label: 'Modelo', name: 'model', type: 'text', placeholder: 'Ingrese el modelo del vehículo' },
      {
        label: 'Capacidad de Carga',
        name: 'loadingCapacity',
        type: 'text',
        placeholder: 'Ingrese la capacidad de carga',
      },
      { label: 'Chasis', name: 'chassis', type: 'text', placeholder: 'Ingrese el número de chasis' },
      { label: 'Foto Frontal', name: 'frontPhoto', type: 'file', placeholder: 'Adjunte la foto frontal' },
      {
        label: 'Foto Lateral Derecha',
        name: 'rightSidePhoto',
        type: 'file',
        placeholder: 'Adjunte la foto lateral derecha',
      },
      { label: 'Foto Trasera', name: 'rearPhoto', type: 'file', placeholder: 'Adjunte la foto trasera' },
      {
        label: 'Foto Lateral Izquierda',
        name: 'leftSidePhoto',
        type: 'file',
        placeholder: 'Adjunte la foto lateral izquierda',
      },
      {
        label: 'Cuenta con Contrato de Fidelizacion',
        name: 'checkcf',
        type: 'checkbox',
      },
      {
        label: 'Vencimiento Curso de Manejo de Sustacias Peligrosas',
        name: 'cfFile',
        type: 'file',
        disabled: true,
      },
      {
        label: 'El vehículo es Tractocamion',
        name: 'checkTC',
        type: 'checkbox',
      },
      {
        label: 'Placa',
        name: 'tcPlaca',
        type: 'text',
        placeholder: 'Ingrese la placa del remolque',
        disabled: true,
      },
      {
        label: 'Foto del Remolque',
        name: 'tcFoto',
        type: 'file',
        disabled: true,
      },
      // Otros campos de información del vehículo
    ],
  },
  // Agregar más secciones y campos según sea necesario
];

export const formDataGuidesLot = [
  {
    sectionTitle: 'Generador de Guías en Lote',
    fields: [
      { label: 'Cliente', type: 'select', name: 'cliente', placeholder: 'Ingrese el cliente' },
      { label: 'Sucursales', type: 'select', name: 'sucursales' },
      {
        label: 'Dirección del Remitente',
        type: 'text',
        name: 'direccionRemitente',
        placeholder: 'Ingrese la dirección',
        disabled: true,
      },
      {
        label: 'Teléfono del Remitente',
        type: 'text',
        name: 'telefonoRemitente',
        placeholder: 'Ingrese el teléfono',
        disabled: true,
      },
      { label: 'CSV Guias Lote', name: 'csvFile', type: 'file' },
    ],
  },
];
export const formDataDeleteGuidesLot = [
  {
    sectionTitle: 'Eliminar Guías en Lote',
    fields: [
      { label: 'Guía de Inicio', type: 'number', name: 'initGuide', placeholder: 'Ingrese una Guía de Inicio' },
      { label: 'Guía Final', type: 'number', name: 'endGuide', placeholder: 'Ingrese una Guía Final' },
    ],
  },
];
export const formDataUpdateDeliveryTest = [
  {
    sectionTitle: 'Pruebas de Entrega',
    fields: [
      {
        label: 'PDF Prueba de Entrega',
        type: 'file',
        name: 'tD1',
        placeholder: 'PDF Prueba de Entrega1',
      },
    ],
  },
];
export const formDataUpdateCollectionTestOneToOne = [
  {
    sectionTitle: 'Prueba de Recogída',
    fields: [
      {
        label: 'PDF Prueba de Recogída',
        type: 'file',
        name: 'tC1',
        placeholder: 'PDF Prueba de Recogída',
      },
    ],
  },
];
export const formDataUpdateCollectionTest = [
  {
    sectionTitle: 'Prueba de Recogída',
    fields: [
      {
        label: 'No. Guías separados por coma',
        type: 'text',
        name: 'idShipping',
        placeholder: 'Ingrese los No. Guías separados por coma',
      },
      {
        label: 'PDF Prueba de Recogída',
        type: 'file',
        name: 'tC1',
        placeholder: 'PDF Prueba de Recogída',
      },
    ],
  },
];
export const formDataCreateDispatches = [
  {
    sectionTitle: 'Crear Despacho Vehiculos',
    fields: [
      {
        label1: 'guías disponibles para despacho',
        label2: 'guías en orden de servício',
        type: 'selectPills',
        name: 'orderService',
      },
      {
        label: 'Seleccione el conductor',
        type: 'select',
        name: 'driverID',
        options: [],
      },
      {
        label: 'Fecha del despacho',
        type: 'date',
        name: 'shippingDate',
        placeholder: 'Ingrese fecha de envío',
      },
      {
        label: '¿Este despacho es prioritario (Cita)?',
        name: 'shippingTimeCheck',
        type: 'checkbox',
      },
      {
        label: 'Hora de entrega',
        type: 'time',
        name: 'shippingTime',
        placeholder: 'Ingrese hora de envío',
        disabled: true,
      },
    ],
  },
];
export const formDataCreateDispatchesMoto = [
  {
    sectionTitle: 'Crear Entrega Motorizado',
    fields: [
      {
        label: 'Seleccione el conductor',
        type: 'select',
        name: 'driverIDMoto',
        options: [],
      },
      {
        label: 'Ciudad',
        type: 'select',
        name: 'origen',
        options: [],
      },
      {
        label: 'Dirección de origen',
        type: 'text',
        name: 'originOrder',
        placeholder: 'Ingrese la dirección de origen',
      },
      {
        label: 'Dirección de destino',
        type: 'text',
        name: 'destinyOrder',
        placeholder: 'Ingrese la dirección de destino',
      },
      {
        label: 'Detalle del envío',
        type: 'textarea',
        name: 'detailOrderService',
        placeholder: 'Ingrese la orden de servicio, o detalles del envío',
      },
      {
        label: 'Fecha del despacho',
        type: 'date',
        name: 'date',
        placeholder: 'Ingrese fecha de envío',
      },
      {
        label: 'Hora de entrega',
        type: 'time',
        name: 'time',
        placeholder: 'Ingrese hora de envío',
      },
    ],
  },
];

export const totalLoad = [
  {
    nameDriver: 'Luis Milano',
    licensePlate: 'ABC123',
    totalLoad: [
      { serviceOrder: 1, client: 'Cliente1' },
      { serviceOrder: 2, client: 'Cliente2' },
      { serviceOrder: 3, client: 'Cliente3' },
      { serviceOrder: 4, client: 'Cliente4' },
      { serviceOrder: 5, client: 'Cliente5' },
      { serviceOrder: 6, client: 'Cliente6' },
    ],
  },
  {
    nameDriver: 'Pepito Perez',
    licensePlate: 'ABC123',
    totalLoad: [
      { serviceOrder: 1, client: 'Cliente1' },
      { serviceOrder: 2, client: 'Cliente2' },
      { serviceOrder: 3, client: 'Cliente3' },
    ],
  },
];

export const formDatacreatePreInvoice = [
  {
    sectionTitle: 'Buscar Guías a Pre Facturar',
    fields: [
      { label: 'Cliente', type: 'select', name: 'cliente', placeholder: 'Ingrese el cliente' },
      {
        label: 'Fecha Inicial',
        name: 'fechaInicio',
        type: 'date',
        placeholder: 'Ingrese Rango de Fecha de Inicio',
      },
      {
        label: 'Fecha Final',
        name: 'fechaFinal',
        type: 'date',
        placeholder: 'Ingrese Fecha Final',
      },
      {
        label: '',
        titleBTN: 'Consultar',
        type: 'btn',
      },
    ],
  },
];

export const dataSelectUserType = [
  { value: 'users', label: 'Colaborador Air Logistics R&R' },
  { value: 'clients', label: 'Un Cliente' },
  { value: 'supplier', label: 'Un Proveedor' },
];

export const dataInputsAddItem = [
  {
    sectionTitle: 'Agregar Item Personalizados',
    fields: [
      {
        label: 'Descripción',
        type: 'text',
        name: 'description',
        placeholder: 'Ingrese la descripción del item',
        disabled: false,
      },
      {
        label: 'Cantidad',
        type: 'number',
        name: 'quantity',
        placeholder: 'Ingrese la cantidad del item',
        disabled: false,
      },
      {
        label: 'Valor Unitario',
        type: 'number',
        name: 'price',
        placeholder: 'Ingrese el valor del item',
        disabled: false,
      },
      {
        label: '',
        titleBTN: 'Agregar Item a Pre Factura',
        type: 'btn',
      },
    ],
  },
];
