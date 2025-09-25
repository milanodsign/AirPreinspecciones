import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

export const customAlert = (resultado) => {
  MySwal.fire({
    confirmButtonColor: '#c13989',
    title: <strong>{resultado.status === 'success' ? '¡Buen Trabajo!' : 'Ha ocurrido un Error'}</strong>,
    html: <i>{resultado.message}</i>,
    icon: `${resultado.status}`,
  }).then((result) => {
    if (result.isConfirmed) {
      location.reload();
    }
  });
};

export const checkDeclaredValue = ({ declaredValue }) => {
  const MIN_REQUIRED_VALUE = 200000;
  const MIN_REPORT_VALUE = 100000000;

  if (declaredValue < MIN_REQUIRED_VALUE) {
    showWarningMessage('El Valor Declarado', `debe ser mayor o igual a $${MIN_REQUIRED_VALUE}`);
  } else if (declaredValue >= MIN_REPORT_VALUE) {
    showWarningMessage(
      'El Valor Declarado',
      `
      Requiere ser reportado al analista de operaciones mediante e-mail.
      De no ser así, no se tendrá en cuenta el seguro.
    `,
    );
  }
};

const showWarningMessage = (title, message) => {
  MySwal.fire({
    confirmButtonColor: '#c13989',
    title: <strong>{title}</strong>,
    html: <i>{message}</i>,
    icon: 'warning',
  });
};

export const buildClientsSubMenu = (data) => {
  return data.map((item) => {
    return {
      name: item.name, // Ajusta esto según la estructura real de tus objetos de cliente
      link: `/allGuides/${item.clientID}`, // Ajusta la lógica del enlace según tu estructura
      icon: 'chevron',
      subMenu: [], // Puedes añadir submenús adicionales si es necesario
    };
  });
};

export const getYearOptions = () => {
  const currentYear = new Date().getFullYear();
  const startYear = 2018;
  const yearOptions = [];

  for (let year = startYear; year <= currentYear; year++) {
    yearOptions.push(
      <option key={year} value={year}>
        {year}
      </option>,
    );
  }

  return yearOptions;
};

export const formatFecha = (dateString) => {
  const [year, month, day] = dateString.split('-').map(Number);

  // Agrega un cero delante si el día o el mes es menor que 10
  const formattedDay = day < 10 ? '0' + day : day;
  const formattedMonth = month < 10 ? '0' + month : month;

  const formattedDate = `${formattedDay}/${formattedMonth}/${year}`;
  return formattedDate;
};

export const formatHora = (timeString) => {
  const [hours, minutes, seconds] = timeString.split(':').map(Number);

  const ampm = hours >= 12 ? 'PM' : 'AM';
  const formattedHours = hours % 12 || 12; // convierte la hora a formato 12 horas

  const formattedTime = `${formattedHours}:${minutes < 10 ? '0' + minutes : minutes} ${ampm}`;
  return formattedTime;
};

export const formatNumber4 = (numero) => {
  // Asegurarse de que el número sea un entero positivo
  numero = Math.abs(Math.floor(numero));

  // Convertir el número a cadena y obtener su longitud
  let numeroStr = numero.toString();
  let longitud = numeroStr.length;

  // Agregar ceros a la izquierda si es necesario
  while (longitud < 4) {
    numeroStr = '0' + numeroStr;
    longitud++;
  }

  return numeroStr;
};

export const formatNumberCustom = (value) => {
  // Convertir a número si es una cadena
  const number = typeof value === 'string' ? parseFloat(value) : value;

  // Asegurarse de que el valor es un número válido
  if (isNaN(number)) {
    throw new Error('El valor proporcionado no es un número válido');
  }

  // Formatear el número
  const [integerPart, decimalPart] = number.toFixed(2).split('.');
  const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `$${formattedIntegerPart},${decimalPart}`;
};
