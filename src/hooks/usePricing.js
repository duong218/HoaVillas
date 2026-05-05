import { useState, useEffect } from 'react';
import { fetchPricingFromSheet } from '../utils/fetchVillas';
import { PRICING_CARDS as FALLBACK_PRICING } from '../data/constants';

/**
 * Custom hook to manage pricing data from Google Sheets with a fallback.
 */
export const usePricing = () => {
  const [data, setData] = useState(FALLBACK_PRICING);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const pricing = await fetchPricingFromSheet();
        if (isMounted) {
          setData(pricing);
          setLoading(false);
        }
      } catch (err) {
        console.error('Pricing hook error:', err);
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
