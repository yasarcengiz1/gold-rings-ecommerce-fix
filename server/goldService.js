import fetch from 'node-fetch';

let cachedPrice = null;
let cacheTimestamp = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

export async function getGoldPricePerGram() {
  const now = Date.now();
  
  // Return cached price if still valid
  if (cachedPrice && cacheTimestamp && (now - cacheTimestamp) < CACHE_DURATION) {
    return cachedPrice;
  }
  
  try {
    const response = await fetch('https://api.exchangerate.host/convert?from=XAU&to=USD');
    const data = await response.json();
    
    if (!data.result) {
      throw new Error('Invalid response from gold price API');
    }
    
    // Convert from USD per troy ounce to USD per gram
    const pricePerGram = data.result / 31.1034768;
    
    // Update cache
    cachedPrice = pricePerGram;
    cacheTimestamp = now;
    
    return pricePerGram;
  } catch (error) {
    console.error('Error fetching gold price:', error);
    
    // Return cached price if available, otherwise use fallback
    if (cachedPrice) {
      console.log('Using cached gold price due to API error');
      return cachedPrice;
    }
    
    // Fallback price (approximate USD per gram)
    console.log('Using fallback gold price');
    return 65;
  }
}