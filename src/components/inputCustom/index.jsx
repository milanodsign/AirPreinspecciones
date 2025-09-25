import React, { useState } from 'react';
import Select from 'react-select';
import { useSelector } from 'react-redux';
import { formatNumber4 } from '../../utils/custom';
import logo from '../../assets/logo_sm.png';
import { IconMinus } from '@tabler/icons-react';

const InputCustom = ({
  field,
  formState,
  handleInputChange,
  handleGetDeclaredValue,
  handleChangeCheckboxes,
  handleGuidesClick,
  dataGuides,
  handleSubmit,
  disabledRecogida,
  disabledEntrega,
  handleChangeAttrDisabledSelect,
}) => {
  const { municipality, clients, branchForClient, driversOptions, servicesOrders, drivers, driversMotoOptions } =
    useSelector((store) => store.auth);
  const [isLoading, setIsLoading] = useState(false);

  const isPolizaField = [
    'ARL',
    'ARLExpiration',
    'ARLDocument',
    'SOAT',
    'SOATExpiration',
    'SOATDocument',
    'TM',
    'TMExpiration',
    'TMDocument',
    'noFactura',
    'noPedido',
    'vFlete',
    'checkRecaudo',
    'montoRecuado',
    'tD1',
    'tD2',
    'tD3',
    'tD4',
    'tD5',
    'tD6',
    'mspv',
    'cmsp',
    'mdv',
    'cmd',
    'mav',
    'cma',
    'isvv',
    'cisv',
    'names',
    'surname',
    'secondSurname',
    'docType',
    'docNumber',
    'ccDocument',
    'avatarDriver',
    'avatarDriverLeft',
    'avatarDriverRight',
    'contactEmergency',
    'parentContactEmergency',
    'phoneContactEmergency',
    'gpsEmpresa',
    'gpsUser',
    'gpsPass',
    'checkTC',
    'tcPlaca',
    'tcFoto',
  ].includes(field.name);

  const isCol2 = ['cantidad', 'peso', 'largo', 'ancho', 'alto', 'pesoVolumetrico'].includes(field.name);
  const isCol6 = [
    'bankingCertification',
    'TP',
    'TPDocument',
    'company1Name',
    'company2Name',
    'company1Role',
    'company2Role',
    'rutDocument',
    'rutDocumentFile',
    'holderAddress',
    'holderPhone',
    'ownerAddress',
    'ownerPhone',
    'checkcf',
    'cfFile',
    'idShipping',
    'tC1',
    'fExt',
    'fvExt',
  ].includes(field.name);
  const isCol12 = ['selectDriverID'].includes(field.name);

  const fieldClassName = isPolizaField
    ? 'col-md-4 col-sd-12 d-flex flex-column mb-2 continput'
    : isCol2
      ? 'col-md-2 col-sd-12 d-flex flex-column mb-2 continput'
      : isCol6
        ? 'col-md-6 col-sd-12 d-flex flex-column mb-2 continput'
        : isCol12
          ? 'col-md-12 col-sd-12 d-flex flex-column mb-2 continput'
          : 'col-md-3 col-sd-12 d-flex flex-column mb-2 continput';

  const renderSelectOptions = () => {
    if (field.name === 'cliente' && clients) {
      return clients.map((option) => ({
        value: option.clientID,
        label: option.name,
      }));
    } else if ((field.name === 'origen' || field.name === 'destino') && municipality) {
      return municipality.map((option) => ({
        value: option.muncp,
        label: option.muncp,
      }));
    } else if (field.name === 'sucursales' && branchForClient[0]) {
      return (
        branchForClient[0].length > 0 &&
        branchForClient[0]?.map((option) => ({
          value: option.id,
          label: option.branchName,
        }))
      );
    } else if (field.name === 'orderService' && servicesOrders) {
      return (
        servicesOrders.length > 0 &&
        servicesOrders?.map((option) => ({
          value: option.id,
          label: formatNumber4(option.id),
        }))
      );
    } else if (field.name === 'driverID' && driversOptions) {
      return driversOptions;
    } else if (field.name === 'driverIDMoto' && driversMotoOptions) {
      return driversMotoOptions;
    } else if (field.name === 'selectDriverID' && drivers) {
      return (
        drivers.length > 0 &&
        drivers?.map((option) => ({
          value: option.id,
          label: `${option.docType} ${option.docNumber}`,
        }))
      );
    } else if (field.options) {
      return field.options.map((option) => ({
        value: option.value,
        label: option.name,
      }));
    }

    return [];
  };

  const handleGetDataToolTip = (data) => {
    setDataToolTips(data);
    // console.log(data);
    console.log('dataToolTips actualizado:', dataToolTips);
  };

  return (
    <div
      className={
        field.type === 'textarea'
          ? 'col-12'
          : field.name === 'shippingTimeCheck'
            ? 'align-items-center col-md-3 col-sd-12 continput d-flex justify-content-start mb-2 checkContent'
            : field.type === 'checkbox' && field.name === 'checkcf'
              ? 'align-items-center col-md-6 col-sd-12 continput d-flex justify-content-start mb-2 checkContent'
              : field.type === 'checkbox'
                ? 'align-items-center col-md-4 col-sd-12 continput d-flex justify-content-start mb-2 checkContent'
                : field.type === 'selectPills'
                  ? 'col-12 mb-2'
                  : fieldClassName
      }
    >
      {field.type !== 'checkbox' && field.type !== 'selectPills' ? <label htmlFor="">{field.label}</label> : ''}
      {field.type === 'select' ? (
        <Select
          className="react-select-container"
          classNamePrefix="react-select"
          name={field.name}
          id={field.name}
          isLoading={isLoading}
          defaultValue={`Seleccione ${field.name}`}
          value={formState[field.name]}
          options={renderSelectOptions()}
          onChange={(e) => handleInputChange(e, field.name)}
          isDisabled={field.disabled ? field.disabled : false}
        />
      ) : field.type === 'textarea' ? (
        <textarea
          className="form-control"
          name={field.name}
          id={field.name}
          value={formState[field.name]}
          onChange={(e) => handleInputChange(e.target.value, field.name)}
          placeholder={field.placeholder}
        />
      ) : field.type === 'checkbox' ? (
        <>
          <input
            className="form-check-input"
            type={field.type}
            name={field.name}
            id={field.name}
            onChange={handleChangeCheckboxes}
          />
          <label className="form-check-label" htmlFor={field.name}>
            {field.label}
          </label>
        </>
      ) : field.type === 'selectPills' ? (
        <div className="d-flex gap-3 w-100">
          <div className="d-block w-50">
            <label>
              {dataGuides.length} {field.label1}
            </label>
            <div className="contPills">
              {dataGuides.length > 0 ? (
                <>
                  {dataGuides.map((pill, i) => (
                    <span
                      className="btn btn-success btnPill"
                      key={i}
                      onDoubleClick={() => handleGuidesClick(pill, 'guidesCollector')}
                    >
                      <ul>
                        <li>
                          <b>No. Guía: </b>
                          {pill.idShipping}
                        </li>
                        <li>
                          <b>Cliente: </b>
                          {pill.clientName}
                        </li>
                        <li>
                          <b>Destino: </b>
                          {pill.recipientAddress}, {pill.destinationLocation}
                        </li>
                        <li>
                          <b>Tipo de Servicio: </b>
                          <span style={{ textTransform: 'uppercase' }}>{pill.serviceType}</span>
                        </li>
                      </ul>
                    </span>
                  ))}
                </>
              ) : (
                <div className="align-items-center d-flex flex-column justify-content-center w-100">
                  <img className="img-fluid imgNoData" src={logo} alt="ALRR" />
                  <h6 className="text-center">
                    No hay guías disponibles
                    <br />
                    para crear despachos
                  </h6>
                </div>
              )}
            </div>
          </div>
          <div className="d-block w-50">
            <label>
              {formState[field.name].length} {field.label2}
            </label>
            <div className="contPills">
              {formState[field.name].map((pill, i) => (
                <>
                  <span
                    className="btn btn-primary btnPill"
                    key={i}
                    onDoubleClick={() => handleGuidesClick(pill, 'servicesOrder')}
                  >
                    <ul>
                      <li>
                        <b>No. Guía: </b>
                        {pill.idShipping}
                      </li>
                      <li>
                        <b>Cliente: </b>
                        {pill.clientName}
                      </li>
                      <li>
                        <b>Destino: </b>
                        {pill.recipientAddress}, {pill.destinationLocation}
                      </li>
                      <li>
                        <b>Tipo de Servicio: </b>
                        <span style={{ textTransform: 'uppercase' }}>{pill.serviceType}</span>
                      </li>
                    </ul>
                  </span>
                </>
              ))}
            </div>
          </div>
        </div>
      ) : field.type === 'btn' ? (
        <button onClick={handleSubmit} style={{ marginTop: '18px', height: '40px', padding: 0 }}>
          {field.titleBTN}
        </button>
      ) : field.type === 'rut' ? (
        <div className="d-flex m-0 row">
          <input
            className="form-control col-8"
            type="number"
            name={field.name[0]}
            id={field.name[0]}
            value={formState[field.name[0]]}
            onChange={(e) => handleInputChange(e.target.value, field.name[0])}
            disabled={field.disabled ? field.disabled : false}
          />
          <span className="align-items-center col-2 d-flex justify-content-center">
            <IconMinus />
          </span>
          <input
            className="form-control col-2"
            type="number"
            name={field.name[1]}
            id={field.name[1]}
            value={formState[field.name[1]]}
            onChange={(e) => handleInputChange(e.target.value, field.name[1])}
            disabled={field.disabled ? field.disabled : false}
          />
        </div>
      ) : field.type === 'selectSencillo' ? (
        <div className="d-flex m-0 row">
          <select
            className="form-control col-8"
            name={field.name}
            id={field.name}
            // value={formState[field.name]}
            onChange={(e) => handleInputChange(e.target.value, field.name)}
            disabled={field.disabled ? field.disabled : false}
          >
            <option value="">Seleccione</option>
            {field.options.map((option, i) => (
              <option key={i} value={option.value}>
                {option.name}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <input
          className="form-control"
          type={field.type}
          name={field.name}
          id={field.name}
          value={formState[field.name]}
          onChange={(e) => handleInputChange(e.target.value, field.name)}
          onBlur={(e) => (field.name === 'valDeclarado' ? handleGetDeclaredValue(e.target.value) : null)}
          placeholder={field.placeholder}
          disabled={field.disabled ? field.disabled : false}
        />
      )}
    </div>
  );
};

export default InputCustom;
