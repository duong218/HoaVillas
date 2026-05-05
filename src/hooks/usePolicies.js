import { useState, useEffect } from 'react';
import { fetchPoliciesFromSheet } from '../utils/fetchVillas';
import { PAYMENT_POLICIES as FALLBACK_POLICIES } from '../data/constants';

/**
 * Custom hook to manage payment policies from Google Sheets.
 */
export const usePolicies = () => {
  const [data, setData] = useState(FALLBACK_POLICIES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const policies = await fetchPoliciesFromSheet();
        if (isMounted) {
          setData(policies);
          setLoading(false);
        }
      } catch (err) {
        console.error('Policies hook error:', err);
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
