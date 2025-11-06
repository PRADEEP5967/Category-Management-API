import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import categoryRoutes from './routes/categoryRoutes';
import subCategoryRoutes from './routes/subCategoryRoutes';
import itemRoutes from './routes/itemRoutes';
import createTables from './database/schema';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subCategoryRoutes);
app.use('/api/items', itemRoutes);

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Root endpoint - API Documentation
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'E-commerce Category Management API',
    version: '1.0.0',
    server: 'Running',
    status: 'All routes active and working',
    
    quickStart: [
      { 
        step: 1, 
        action: 'Create Category', 
        method: 'POST',
        endpoint: '/api/categories',
        body: { name: 'Electronics', tax_applicability: true, tax: 18, tax_type: 'GST' },
        status: '✓ Working'
      },
      { 
        step: 2, 
        action: 'Create SubCategory', 
        method: 'POST',
        endpoint: '/api/subcategories',
        body: { category_id: 1, name: 'Mobile Phones', description: 'Smartphones' },
        note: 'Tax inherited from parent category',
        status: '✓ Working'
      },
      { 
        step: 3, 
        action: 'Create Item', 
        method: 'POST',
        endpoint: '/api/items',
        body: { sub_category_id: 1, name: 'iPhone 15 Pro', base_amount: 1000, discount: 100 },
        note: 'total_amount auto-calculated: 1000 - 100 = 900',
        status: '✓ Working'
      },
      { 
        step: 4, 
        action: 'Search Item', 
        method: 'GET',
        endpoint: '/api/items/search?name=iphone',
        status: '✓ Working'
      }
    ],
    
    testInstructions: {
      postman: 'Use Postman: Set method to POST, add header Content-Type: application/json, paste body from quickStart',
      curl: 'curl -X POST http://localhost:3000/api/categories -H "Content-Type: application/json" -d \'{"name":"Test","tax_applicability":true,"tax":10}}\'',
      powershell: 'Invoke-WebRequest -Uri http://localhost:3000/api/categories -Method POST -Headers @{"Content-Type"="application/json"} -Body \'{"name":"Test","tax_applicability":true,"tax":10}}\''
    },
    
    routes: {
      categories: {
        'POST /api/categories': 'Create new category',
        'GET /api/categories': 'Get all categories',
        'GET /api/categories/:id': 'Get category by ID or name',
        'PUT /api/categories/:id': 'Update category'
      },
      subCategories: {
        'POST /api/subcategories': 'Create sub-category (inherits parent tax)',
        'GET /api/subcategories': 'Get all sub-categories',
        'GET /api/subcategories/category/:categoryId': 'Get by category',
        'GET /api/subcategories/:id': 'Get by ID or name',
        'PUT /api/subcategories/:id': 'Update sub-category'
      },
      items: {
        'POST /api/items': 'Create item (total = base - discount)',
        'GET /api/items': 'Get all items',
        'GET /api/items/search?name=X': 'Search items by name',
        'GET /api/items/category/:categoryId': 'Get items by category',
        'GET /api/items/subcategory/:subCategoryId': 'Get items by sub-category',
        'GET /api/items/:id': 'Get item by ID or name',
        'PUT /api/items/:id': 'Update item'
      }
    }
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Initialize database and start server
const startServer = async () => {
  try {
    // Create database tables
    await createTables();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`API Documentation: http://localhost:${PORT}/`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
