export async function fetchProducts(filters = {}) {
  const params = new URLSearchParams();
  
  if (filters.priceMin) params.append('priceMin', filters.priceMin);
  if (filters.priceMax) params.append('priceMax', filters.priceMax);
  if (filters.popularityMin) params.append('popularityMin', filters.popularityMin);
  
  const queryString = params.toString();
  const url = `/api/products${queryString ? '?' + queryString : ''}`;
  
  console.log('Fetching:', url);
  
  const response = await fetch(url);
  
  if (!response.ok) {
    const errorText = await response.text();
    console.error('API Error:', response.status, errorText);
    throw new Error(`Failed to fetch products: ${response.status}`);
  }
  
  const data = await response.json();
  console.log('Products received:', data.length);
  return data;
}