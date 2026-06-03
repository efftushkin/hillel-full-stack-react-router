import { useParams, Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import CoffeeList from './CoffeeList';

function CoffeeLayout() {
  const { type } = useParams(); // 'hot' or 'iced'
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    fetch(`https://api.sampleapis.com/coffee/${type}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch drinks');
        }
        return res.json();
      })
      .then((data) => {
        setDrinks(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [type]);

  if (loading) {
    return (
      <div className="coffee-layout">
        <div className="loading-container">Loading coffee drinks...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="coffee-layout">
        <div className="error-container">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="coffee-layout">
      <CoffeeList drinks={drinks} type={type} />
      <Outlet context={{ drinks }} />
    </div>
  );
}

export default CoffeeLayout;
