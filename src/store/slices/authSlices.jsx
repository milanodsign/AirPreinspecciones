import { createSlice } from '@reduxjs/toolkit';
import { BASE_URL } from '../../utils/customURL';
import { customAlert } from '../../utils/custom';

import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

const initialState = {
  dataUser: JSON.parse(localStorage.getItem('dataUser')) || {},
  municipality: JSON.parse(localStorage.getItem('municipality')) || [],
  clients: JSON.parse(localStorage.getItem('clients')) || [],
  users: JSON.parse(localStorage.getItem('users')) || [],
  drivers: JSON.parse(localStorage.getItem('drivers')) || [],
  vehicles: JSON.parse(localStorage.getItem('vehicles')) || [],
  driversOptions: JSON.parse(localStorage.getItem('driversOptions')) || [],
  driversMotoOptions: JSON.parse(localStorage.getItem('driversMotoOptions')) || [],
  suppliers: JSON.parse(localStorage.getItem('suppliers')) || [],
  branch: JSON.parse(localStorage.getItem('branch')) || [],
  branchForClient: [],
  guidesForClient: [],
  auth: JSON.parse(localStorage.getItem('auth')) || false,
  paginationGuides: {},
  servicesOrders: [],
  notifications: [],
  userChats: [],
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setValidate: (state, action) => {
      state.auth = action.payload;
      localStorage.setItem('auth', action.payload);
    },
    setDataUser: (state, action) => {
      state.dataUser = action.payload;
      localStorage.setItem('dataUser', JSON.stringify(action.payload));
    },
    setMunicipality: (state, action) => {
      state.municipality = action.payload;
      localStorage.setItem('municipality', JSON.stringify(action.payload));
    },
    setClients: (state, action) => {
      state.clients = action.payload;
      localStorage.setItem('clients', JSON.stringify(action.payload));
    },
    setUsers: (state, action) => {
      state.users = action.payload;
      localStorage.setItem('users', JSON.stringify(action.payload));
    },
    setDrivers: (state, action) => {
      state.drivers = action.payload;
      localStorage.setItem('drivers', JSON.stringify(action.payload));
    },
    setVehicles: (state, action) => {
      state.vehicles = action.payload;
      localStorage.setItem('vehicles', JSON.stringify(action.payload));
    },
    setDriversOptions: (state, action) => {
      state.driversOptions = action.payload;
      localStorage.setItem('driversOptions', JSON.stringify(action.payload));
    },
    setDriversMotoOptions: (state, action) => {
      state.driversMotoOptions = action.payload;
      localStorage.setItem('driversMotoOptions', JSON.stringify(action.payload));
    },
    setSuppliers: (state, action) => {
      state.suppliers = action.payload;
      localStorage.setItem('suppliers', JSON.stringify(action.payload));
    },
    setBranch: (state, action) => {
      state.branch = action.payload;
      localStorage.setItem('branch', JSON.stringify(action.payload));
    },
    setBranchForClient: (state, action) => {
      state.branchForClient = action.payload;
    },
    setGuidesForClient: (state, action) => {
      state.guidesForClient = action.payload;
    },
    setGuidesPagination: (state, action) => {
      state.paginationGuides = action.payload;
    },
    setServicesOrders: (state, action) => {
      state.servicesOrders = action.payload;
    },
    logOut: (state) => {
      state.dataUser = {};
      state.auth = false;
      localStorage.clear();
    },
    setNotifications: (state, action) => {
      state.notifications = action.payload;
    },
    setUserChats: (state, action) => {
      state.userChats = [...state.userChats, action.payload];
    },
    deleteUserChat: (state, action) => {
      const newData = state.userChats.filter((item) => item.idUser !== action.payload);
      state.userChats = newData;
    },
  },
});

export const fetchLoginUser = (dataFormLogin) => (dispatch) => {
  var myHeaders = new Headers();
  myHeaders.append('Content-Type', 'application/x-www-form-urlencoded');

  var urlencoded = new URLSearchParams();
  urlencoded.append('email', dataFormLogin.email);
  urlencoded.append('password', dataFormLogin.password);
  urlencoded.append('userType', dataFormLogin.userType.value);
  urlencoded.append('action', dataFormLogin.action);

  var requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: urlencoded,
    redirect: 'follow',
  };

  fetch(`${BASE_URL}/v1/auth/auth.php`, requestOptions)
    .then((response) => response.json())
    .then((result) => {
      if (result.status !== 'success') {
        dispatch(setValidate(false));
        customAlert(result);
      }
      if (result.status === 'success') {
        dispatch(setValidate(true));
        dispatch(setDataUser(result.dataUser));
        dispatch(getMunicipality());
        dispatch(getClients());
      }
    });
};
export const getMunicipality = () => (dispatch) => {
  fetch(`${BASE_URL}/v1/municipality/getAll.php`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setMunicipality(result.data));
      } else dispatch(setMunicipality([]));
    })
    .catch((error) => console.log(error));
};
export const getClients = () => (dispatch) => {
  fetch(`${BASE_URL}/v1/clients/getAll.php`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setClients(result.data));
      } else dispatch(setClients([]));
    })
    .catch((error) => console.log(error));
};
export const getBranch = () => (dispatch) => {
  fetch(`${BASE_URL}/v1/branch/getAllData.php`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setBranch(result.data));
      } else dispatch(setBranch([]));
    })
    .catch((error) => console.log(error));
};
export const getBranchForClient = (clientID) => (dispatch) => {
  fetch(`${BASE_URL}/v1/branch/getClientID.php?clientID=${clientID}`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setBranchForClient([result.data]));
      } else dispatch(setBranchForClient([]));
    })
    .catch((error) => console.log(error));
};
export const getUsers = () => (dispatch) => {
  fetch(`${BASE_URL}/v1/users/getAllData.php`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setUsers(result.data));
      } else dispatch(setUsers([]));
    })
    .catch((error) => console.log(error));
};
export const getDrivers = () => (dispatch) => {
  fetch(`${BASE_URL}/v1/drivers/getAllData.php`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setDrivers(result.data));
      } else dispatch(setDrivers([]));
    })
    .catch((error) => console.log(error));
};
export const getVehicles = () => (dispatch) => {
  fetch(`${BASE_URL}/v1/vehicles/getAllData.php`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setVehicles(result.data));
      } else dispatch(setVehicles([]));
    })
    .catch((error) => console.log(error));
};
export const getSuppliers = () => (dispatch) => {
  fetch(`${BASE_URL}/v1/supplier/getAllData.php`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setSuppliers(result.data));
      } else dispatch(setSuppliers([]));
    })
    .catch((error) => console.log(error));
};
export const getGuidesForClient = (anio, clientID) => (dispatch) => {
  fetch(`${BASE_URL}/v1/shipping/getAllData.php?anio=${anio}&clientID=${clientID}`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setGuidesForClient(result.data));
        dispatch(setGuidesPagination(result.pagination));
      } else dispatch(setGuidesForClient([]));
    })
    .catch((error) => console.log(error));
};
export const getGuidesForClientPagination = (anio, clientID, page) => (dispatch) => {
  fetch(`${BASE_URL}/v1/shipping/getAllData.php?anio=${anio}&clientID=${clientID}&page=${page}&perPage=10`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setGuidesForClient(result.data));
        dispatch(setGuidesPagination(result.pagination));
      } else {
        dispatch(setGuidesForClient([]));
        dispatch(setGuidesPagination({}));
      }
    })
    .catch((error) => console.log(error));
};
export const getGuidesForClientSearch = (searchTerm, clientID) => (dispatch) => {
  fetch(`${BASE_URL}/v1/shipping/getDataSearch.php?searchTerm=${searchTerm}&clientID=${clientID}`)
    .then((response) => response.json())
    .then((result) => {
      if (result.status === 'success') {
        dispatch(setGuidesForClient(result.data));
        dispatch(setGuidesPagination(result.pagination));
      } else {
        dispatch(setGuidesForClient([]));
        dispatch(setGuidesPagination({}));
      }
    })
    .catch((error) => console.log(error));
};
export const fetchLogout = (email, userType) => (dispatch) => {
  var myHeaders = new Headers();
  myHeaders.append('Content-Type', 'application/x-www-form-urlencoded');

  var urlencoded = new URLSearchParams();
  urlencoded.append('email', email);
  urlencoded.append('userType', userType);
  urlencoded.append('action', 'logout');

  var requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: urlencoded,
    redirect: 'follow',
  };

  fetch(`${BASE_URL}/v1/auth/auth.php`, requestOptions)
    .then((response) => response.json())
    .then((result) => result.status === 'success' && dispatch(logOut()))
    .catch((error) => console.log('error', error));
};

export const fetchCreateGuide = (dataForm) => (dispatch) => {
  let formData = new FormData();
  formData.append('codCliente', dataForm.cliente.value);
  formData.append('nomRemitente', dataForm.cliente.label);
  formData.append('dirRemitente', dataForm.direccionRemitente);
  formData.append('tlfRemitente', dataForm.telefonoRemitente);
  formData.append('nomDestinatario', dataForm.nombreDestinatario);
  formData.append('dirDestinatario', dataForm.direccionDestinatario);
  formData.append('tlfDestinatario', dataForm.telefonoDestinatario);
  formData.append('tipoServ', dataForm.tipoServicio.value);
  formData.append('dateShipping', dataForm.fechaCreacion);
  formData.append('origen', dataForm.origen.value);
  formData.append('destino', dataForm.destino.value);
  formData.append('cant', dataForm.cantidad);
  formData.append('peso', dataForm.peso);
  formData.append('largo', dataForm.largo);
  formData.append('ancho', dataForm.ancho);
  formData.append('alto', dataForm.alto);
  formData.append('pesoVol', dataForm.pesoVolumetrico);
  formData.append('tipoCarga', dataForm.tipoCarga.value);
  formData.append('temp', dataForm.temperatura);
  formData.append('contPaq', dataForm.contenido);
  formData.append('valDec', dataForm.valDeclarado);

  fetch(`${BASE_URL}/v1/shipping/create.php`, {
    method: 'POST',
    body: formData,
  })
    .then((response) => {
      // Extraer el idShipping y configurar el nombre del archivo PDF
      const idShipping = response.headers.get('idShipping');
      const filename = idShipping ? `Guía_No_${idShipping}.pdf` : 'Guía_No_.pdf';

      // Manejar la respuesta del servidor
      return response.json().then((result) => {
        if (response.status === 200 && result.status === 'success') {
          // Si la respuesta es un éxito, mostrar el mensaje de éxito y continuar con la descarga del PDF
          MySwal.fire({
            confirmButtonColor: '#c13989',
            title: <strong>¡Buen Trabajo!</strong>,
            html: <i>{result.message}</i>,
            icon: 'success',
          }).then((resultPDF) => {
            if (resultPDF.isConfirmed) {
              const pdfFetchUrl = `${BASE_URL}/v1/shipping/${filename}`;

              return fetch(pdfFetchUrl, {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/pdf',
                },
              });
            }
          });
        } else {
          // Si la respuesta no es un éxito o el resultado no es 'success', manejar el error
          MySwal.fire({
            confirmButtonColor: '#c13989',
            title: <strong>Ha ocurrido un Error</strong>,
            html: <i>{result.message}</i>,
            icon: 'error',
          });
          return Promise.reject({ result });
        }
      });
    })
    .then((response) => response.blob())
    .then((blob) => {
      // Crear URL del blob
      const url = window.URL.createObjectURL(blob);

      // Crear elemento <a> para descargar el PDF
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();

      // Liberar el objeto URL
      window.URL.revokeObjectURL(url);
    })
    .catch((error) => console.error(error));
};

export const fetchAllDriversOptions = () => (dispatch) => {
  try {
    fetch(`${BASE_URL}/v1/drivers/getAllOptionsSelect.php`)
      .then((response) => response.json())
      .then((result) => dispatch(setDriversOptions(result.data)))
      .catch((error) => console.log(error));
  } catch (error) {
    error.log(error);
  }
};
export const fetchAllDriversMotoOptions = () => (dispatch) => {
  try {
    fetch(`${BASE_URL}/v1/drivers/getAllMotoOptionsSelect.php`)
      .then((response) => response.json())
      .then((result) => dispatch(setDriversMotoOptions(result.data)))
      .catch((error) => console.log(error));
  } catch (error) {
    error.log(error);
  }
};

export const fetchServicesOrdersAct = () => (dispatch) => {
  try {
    fetch(`${BASE_URL}/v1/shipping/optionSelectServicesOrder.php`)
      .then((response) => response.json())
      .then((result) => dispatch(setServicesOrders(result.data)));
  } catch (error) {
    console.error('An unexpected error occurred:', error.message);
  }
};

export const {
  setValidate,
  setDataUser,
  setClients,
  setMunicipality,
  setUsers,
  setDrivers,
  setVehicles,
  setSuppliers,
  setGuidesForClient,
  setBranch,
  setBranchForClient,
  setGuidesPagination,
  setDriversOptions,
  setDriversMotoOptions,
  setServicesOrders,
  logOut,
  setNotifications,
  setUserChats,
  deleteUserChat,
} = authSlice.actions;

export default authSlice.reducer;
