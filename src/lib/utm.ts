// UTM Parameter tracking utilities

export interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

const UTM_STORAGE_KEY = 'playoga_utm_params';
const UTM_EXPIRY_DAYS = 30;

/**
 * Extract UTM parameters from URL
 */
export const extractUTMParams = (searchParams: URLSearchParams): UTMParams => {
  const utmParams: UTMParams = {};
  
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  
  utmKeys.forEach((key) => {
    const value = searchParams.get(key);
    if (value) {
      utmParams[key as keyof UTMParams] = value;
    }
  });
  
  return utmParams;
};

/**
 * Store UTM parameters in localStorage with expiry
 */
export const storeUTMParams = (utmParams: UTMParams): void => {
  if (Object.keys(utmParams).length === 0) return;
  
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + UTM_EXPIRY_DAYS);
  
  const data = {
    params: utmParams,
    expiry: expiryDate.toISOString(),
    capturedAt: new Date().toISOString(),
  };
  
  localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(data));
};

/**
 * Retrieve stored UTM parameters if not expired
 */
export const getStoredUTMParams = (): UTMParams | null => {
  const stored = localStorage.getItem(UTM_STORAGE_KEY);
  
  if (!stored) return null;
  
  try {
    const data = JSON.parse(stored);
    const expiryDate = new Date(data.expiry);
    
    if (expiryDate < new Date()) {
      // Expired, remove from storage
      localStorage.removeItem(UTM_STORAGE_KEY);
      return null;
    }
    
    return data.params;
  } catch (error) {
    console.error('Error parsing stored UTM params:', error);
    localStorage.removeItem(UTM_STORAGE_KEY);
    return null;
  }
};

/**
 * Track UTM parameters from current URL
 */
export const trackUTMParams = (): UTMParams => {
  const searchParams = new URLSearchParams(window.location.search);
  const utmParams = extractUTMParams(searchParams);
  
  if (Object.keys(utmParams).length > 0) {
    storeUTMParams(utmParams);
    return utmParams;
  }
  
  // Return stored params if available
  return getStoredUTMParams() || {};
};

/**
 * Clear stored UTM parameters
 */
export const clearUTMParams = (): void => {
  localStorage.removeItem(UTM_STORAGE_KEY);
};

/**
 * Get UTM parameters as query string
 */
export const getUTMQueryString = (): string => {
  const params = getStoredUTMParams();
  if (!params || Object.keys(params).length === 0) return '';
  
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) queryParams.append(key, value);
  });
  
  return queryParams.toString();
};
