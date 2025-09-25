import { Route, Routes, Navigate } from 'react-router-dom';
import FormInspectionThirsParty from '../views/formInspectionThirsParty';
import SelectDriverType from '../views/selectDriverType';
import FormVehicle from '../views/formInspectionVehicle';
import FormMoto from '../views/formInspectionMoto';

const RouterPublic = () => {
  return (
    <Routes>
      <Route path="/" element={<SelectDriverType />} />
      <Route path="/ThirsPartyInspection" element={<FormInspectionThirsParty />} />
      <Route path="/VehicleInspection" element={<FormVehicle />} />
      <Route path="/MotoInspection" element={<FormMoto />} />
      <Route path="*" element={<Navigate to={'/'} />} />
    </Routes>
  );
};

export default RouterPublic;
