import { Routes, Route } from 'react-router-dom';
import RouterPublic from './public_router';

const Router = () => {
  return (
    <Routes>
      <Route path="*" element={<RouterPublic />} />
    </Routes>
  );
};

export default Router;
