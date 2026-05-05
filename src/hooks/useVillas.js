import { useState, useEffect } from 'react';
import { fetchVillasFromSheet } from '../utils/fetchVillas';
import { VILLAS as FALLBACK_VILLAS } from '../data/constants';

/**
 * Custom hook to manage villa data from Google Sheets with a fallback to local constants.
 */
export const useVillas = () => {
  const [data, setData] = useState(FALLBACK_VILLAS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const villas = await fetchVillasFromSheet();
        if (isMounted) {
          setData(villas);
          setLoading(false);
        }
      } catch (err) {
        console.error('Hook fetch error:', err);
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, loading, error };
};
