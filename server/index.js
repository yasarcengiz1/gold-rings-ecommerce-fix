import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { readFile } from 'fs/promises';
import { getGoldPricePerGram } from './goldService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Middleware
app.use(cors());
app.use(express.json());

console.log('🚀 Starting server...');

// Root route
app.get('/', (req, res) => {
  res.json({ 
    status: 'Server is running',
    message: 'Use /api/ping or /api/products endpoints',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.get('/api/ping', (req, res) => {
  console.log('📍 /api/ping called');
  res.json({ ok: true });
});

app.get('/api/products', async (req, res) => {
  console.log('📍 /api/products called');
  console.log('📊 Query params:', req.query);
  
  try {
    const { priceMin, priceMax, popularityMin } = req.query;
    
    // Load products
    const productsPath = path.join(__dirname, '..', 'products.json');
    const productsData = await readFile(productsPath, 'utf-8');
    let products = JSON.parse(productsData);
    
    // Get gold price
    const goldPricePerGram = await getGoldPricePerGram();
    
    // Calculate prices
    products = products.map(product => ({
      ...product,
      price: (product.popularityScore + 1) * product.weight * goldPricePerGram
    }));
    
    console.log('📈 Products before filtering:', products.length);
    
    // Apply filters
    if (priceMin && priceMin !== '') {
      const minPrice = parseFloat(priceMin);
      products = products.filter(p => p.price >= minPrice);
      console.log(`💰 After priceMin filter (>=${minPrice}):`, products.length);
    }
    
    if (priceMax && priceMax !== '') {
      const maxPrice = parseFloat(priceMax);
      products = products.filter(p => p.price <= maxPrice);
      console.log(`💰 After priceMax filter (<=${maxPrice}):`, products.length);
    }
    
    if (popularityMin && popularityMin !== '') {
      const minPopularity = parseFloat(popularityMin);
      console.log(`⭐ Filtering by popularityMin: ${minPopularity}`);
      console.log('⭐ Sample popularityScores:', products.slice(0, 3).map(p => p.popularityScore));
      products = products.filter(p => p.popularityScore >= minPopularity);
      console.log(`⭐ After popularity filter (>=${minPopularity}):`, products.length);
    }
    
    console.log('✅ Final products count:', products.length);
    res.json(products);
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    res.status(500).json({ 
      error: 'Failed to fetch products',
      details: error.message 
    });
  }
});

// 404 handler
app.use((req, res) => {
  console.log('❌ 404:', req.method, req.path);
  res.status(404).json({ 
    error: 'Not found',
    path: req.path,
    method: req.method
  });
});

// In production, serve static files from dist
if (isProduction) {
  const distPath = path.join(__dirname, '..', 'dist');
  app.use(express.static(distPath));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log('📡 API Routes:');
  console.log('   - GET  /api/ping');
  console.log('   - GET  /api/products');
  if (!isProduction) {
    console.log('🎨 Frontend dev server: http://localhost:5173');
  }
});