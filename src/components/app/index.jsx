import { useState, useEffect } from 'react';
import Router from '../../routers/router';
import Loading from '../loading';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 5000);
  }, [loading]);

  if (loading) {
    return <Loading />;
  }

  return <Router />;
};

export default App;
