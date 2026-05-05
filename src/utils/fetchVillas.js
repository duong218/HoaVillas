import { VILLAS as FALLBACK_VILLAS, PRICING_CARDS as FALLBACK_PRICING, PAYMENT_POLICIES as FALLBACK_POLICIES } from '../data/constants';

const SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID || '';
const VILLAS_GID = import.meta.env.VITE_GOOGLE_SHEET_VILLAS_GID || '0';
const PRICING_GID = import.meta.env.VITE_GOOGLE_SHEET_PRICING_GID || '1012372650';
const POLICIES_GID = import.meta.env.VITE_GOOGLE_SHEET_POLICIES_GID || '';

const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;
const VILLAS_URL = `${SHEET_URL}&gid=${VILLAS_GID}`;

/**
 * Converts a standard Google Drive share link to a direct image link.
 * Handles both /file/d/.../view and ?id=... formats.
 */
const convertDriveLink = (link) => {
  if (!link || !link.includes('drive.google.com')) return link;
  
  try {
    let fileId = '';
    if (link.includes('/file/d/')) {
      fileId = link.split('/file/d/')[1].split('/')[0];
    } else if (link.includes('id=')) {
      fileId = new URL(link).searchParams.get('id');
    }
    
    if (fileId) {
      return `https://drive.google.com/uc?export=view&id=${fileId}`;
    }
  } catch (e) {
    console.error('Error parsing Drive link:', e);
  }
  return link;
};

let cachedPromise = null;

/**
 * Fetches villa data from Google Sheets.
 * Uses a singleton promise to ensure we only fetch once per session.
 */
export const fetchVillasFromSheet = () => {
  if (cachedPromise) return cachedPromise;

  cachedPromise = new Promise(async (resolve) => {
    if (!SHEET_ID) {
      console.warn('VITE_GOOGLE_SHEET_ID is not set. Using fallback data.');
      return resolve(FALLBACK_VILLAS);
    }

    try {
      const response = await fetch(VILLAS_URL);
      const text = await response.text();
      
      // Google Sheets returns a string: google.visualization.Query.setResponse({ ... });
      // We need to extract the JSON object between the first "(" and the last ")"
      const jsonData = JSON.parse(text.substring(text.indexOf("(") + 1, text.lastIndexOf(")")));
      
      const rows = jsonData.table.rows;
      const villas = rows.map(row => {
        const c = row.c;
        return {
          name: c[0]?.v || '',
          type: c[1]?.v || '',
          area: c[2]?.v || '',
          rooms: c[3]?.v || '',
          price: c[4]?.v || '',
          image: convertDriveLink(c[5]?.v || ''),
          description: c[6]?.v || '',
          features: c[7]?.v ? c[7].v.split(',').map(f => f.trim()) : [],
        };
      }).filter(v => v.name); // Remove empty rows

      if (villas.length === 0) throw new Error('No data found in sheet');
      
      resolve(villas);
    } catch (error) {
      console.error('Error fetching Google Sheets data:', error);
      resolve(FALLBACK_VILLAS);
    }
  });

  return cachedPromise;
};
let pricingCachedPromise = null;

/**
 * Fetches pricing data from the second tab of Google Sheets (gid=1012372650).
 */
export const fetchPricingFromSheet = () => {
  if (pricingCachedPromise) return pricingCachedPromise;

  const PRICING_URL = `${SHEET_URL}&gid=${PRICING_GID}`;

  pricingCachedPromise = new Promise(async (resolve) => {
    if (!SHEET_ID) return resolve(FALLBACK_PRICING);

    try {
      const response = await fetch(PRICING_URL);
      const text = await response.text();
      const jsonData = JSON.parse(text.substring(text.indexOf("(") + 1, text.lastIndexOf(")")));
      
      const rows = jsonData.table.rows;
      const pricing = rows.map(row => {
        const c = row.c;
        return {
          name: c[0]?.v || '',
          tag: c[1]?.v || '',
          originalPrice: c[2]?.v || '',
          price: c[3]?.v || '',
          feature: c[4]?.v || '',
          area: c[5]?.v || '',
          points: c[6]?.v ? c[6].v.split(',').map(p => p.trim()) : [],
          cta: c[7]?.v || '',
          featured: String(c[8]?.v).toUpperCase() === 'TRUE',
        };
      }).filter(p => p.name);

      if (pricing.length === 0) throw new Error('No pricing data found');
      resolve(pricing);
    } catch (error) {
      console.error('Error fetching pricing data:', error);
      resolve(FALLBACK_PRICING);
    }
  });

  return pricingCachedPromise;
};

let policiesCachedPromise = null;

/**
 * Fetches payment policies from the third tab of Google Sheets.
 */
export const fetchPoliciesFromSheet = () => {
  if (policiesCachedPromise) return policiesCachedPromise;

  const POLICIES_URL = `${SHEET_URL}&gid=${POLICIES_GID}`;

  policiesCachedPromise = new Promise(async (resolve) => {
    if (!SHEET_ID || !POLICIES_GID) return resolve(FALLBACK_POLICIES);

    try {
      const response = await fetch(POLICIES_URL);
      const text = await response.text();
      const jsonData = JSON.parse(text.substring(text.indexOf("(") + 1, text.lastIndexOf(")")));
      
      const rows = jsonData.table.rows;
      const policies = rows.map(row => {
        const c = row.c;
        return {
          title: c[0]?.v || '',
          desc: c[1]?.v || '',
          icon: c[2]?.v || '',
        };
      }).filter(p => p.title);

      if (policies.length === 0) throw new Error('No policy data found');
      resolve(policies);
    } catch (error) {
      console.error('Error fetching policy data:', error);
      resolve(FALLBACK_POLICIES);
    }
  });

  return policiesCachedPromise;
};
