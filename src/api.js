const BASE_URL = 'https://open.er-api.com/v6/latest';

export async function fetchExchangeRates(baseCurrency) {
  try {
    const response = await fetch(`${BASE_URL}/${baseCurrency}`);
    if (!response.ok) throw new Error('API request failed');
    const data = await response.json();
    
    // নিশ্চিত হচ্ছি যেন rates অবজেক্টটি পাওয়া যায়
    return data.rates || null; 
  } catch (error) {
    console.error('Error fetching rates:', error);
    return null;
  }
}