# E-commerce Category Management API

A RESTful API built with **Node.js**, **Express.js**, **TypeScript**, and **PostgreSQL** for managing e-commerce categories, sub-categories, and items with tax calculations.

## 🚀 Features

- **Category Management**: Create, read, and update product categories with tax settings
- **Sub-Category Support**: Hierarchical sub-categories that inherit parent tax by default
- **Item Management**: Full CRUD operations for items with automatic total amount calculation
- **Search Functionality**: Search items by name with case-insensitive matching
- **Tax Handling**: Flexible tax applicability for categories, sub-categories, and items
- **Auto-Calculations**: Total amount automatically calculated as `base_amount - discount`
- **RESTful Design**: Clean API endpoints following REST principles
- **Type Safety**: Full TypeScript implementation for robust code
- **Database Auto-Setup**: Automatic database and table creation on startup

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** (comes with Node.js)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd BackendNodejs
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=your_password
```

### 4. Initialize Database

```bash
npm run init:db
```

This command will:
- Connect to PostgreSQL
- Create the `ecommerce_db` database if it doesn't exist

### 5. Start the Server

**Development Mode** (with hot-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

## 📖 API Documentation

Visit `http://localhost:3000/` for complete interactive API documentation.

### Base URL
```
http://localhost:3000
```

---

## 📂 Categories

### Create Category
**POST** `/api/categories`

```json
{
  "name": "Electronics",
  "image": "https://example.com/electronics.jpg",
  "description": "Electronic items and gadgets",
  "tax_applicability": true,
  "tax": 18,
  "tax_type": "GST"
}
```

### Get All Categories
**GET** `/api/categories`

### Get Category by ID or Name
**GET** `/api/categories/:identifier`

Examples:
- `/api/categories/1` (by ID)
- `/api/categories/Electronics` (by name)

### Update Category
**PUT** `/api/categories/:id`

```json
{
  "tax": 20,
  "description": "Updated description"
}
```

---

## 📁 Sub-Categories

### Create Sub-Category
**POST** `/api/subcategories`

```json
{
  "category_id": 1,
  "name": "Mobile Phones",
  "image": "https://example.com/mobile.jpg",
  "description": "Smartphones and accessories"
}
```

> **Note**: If `tax_applicability` and `tax` are not provided, they inherit from the parent category.

### Get All Sub-Categories
**GET** `/api/subcategories`

### Get Sub-Categories Under a Category
**GET** `/api/subcategories/category/:categoryId`

### Get Sub-Category by ID or Name
**GET** `/api/subcategories/:identifier`

### Update Sub-Category
**PUT** `/api/subcategories/:id`

---

## 📦 Items

### Create Item
**POST** `/api/items`

```json
{
  "sub_category_id": 1,
  "name": "iPhone 15 Pro",
  "image": "https://example.com/iphone15.jpg",
  "description": "Latest iPhone model",
  "tax_applicability": true,
  "tax": 18,
  "base_amount": 1000,
  "discount": 100
}
```

> **Note**: `total_amount` is automatically calculated as `base_amount - discount` (1000 - 100 = 900)

### Get All Items
**GET** `/api/items`

### Get Items Under a Category
**GET** `/api/items/category/:categoryId`

### Get Items Under a Sub-Category
**GET** `/api/items/subcategory/:subCategoryId`

### Get Item by ID or Name
**GET** `/api/items/:identifier`

### Search Items by Name
**GET** `/api/items/search?name=searchTerm`

Example: `/api/items/search?name=iphone`

### Update Item
**PUT** `/api/items/:id`

```json
{
  "base_amount": 1200,
  "discount": 150
}
```

> **Note**: `total_amount` is automatically recalculated when `base_amount` or `discount` is updated.

---

## 🧪 Testing the API

### Using cURL

```bash
# Create a Category
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Electronics","tax_applicability":true,"tax":18,"tax_type":"GST"}'

# Search Items
curl http://localhost:3000/api/items/search?name=iphone
```

### Using PowerShell

```powershell
# Create a Category
Invoke-WebRequest -Uri http://localhost:3000/api/categories `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"name":"Electronics","tax_applicability":true,"tax":18,"tax_type":"GST"}'

# Get All Items
Invoke-WebRequest -Uri http://localhost:3000/api/items
```

### Recommended Tools

- **Postman**: https://www.postman.com/
- **Thunder Client**: VS Code extension
- **Insomnia**: https://insomnia.rest/

---

## 🗂️ Project Structure

```
BackendNodejs/
├── src/
│   ├── config/
│   │   └── database.ts          # PostgreSQL connection
│   ├── controllers/
│   │   ├── CategoryController.ts
│   │   ├── SubCategoryController.ts
│   │   └── ItemController.ts
│   ├── database/
│   │   ├── schema.ts            # Table creation
│   │   └── initDatabase.ts      # Database initialization
│   ├── models/
│   │   ├── types.ts             # TypeScript interfaces
│   │   ├── Category.ts
│   │   ├── SubCategory.ts
│   │   └── Item.ts
│   ├── routes/
│   │   ├── categoryRoutes.ts
│   │   ├── subCategoryRoutes.ts
│   │   └── itemRoutes.ts
│   └── server.ts                # Application entry point
├── .env                         # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── nodemon.json
```

---

## 📊 Database Schema

### Categories Table
- `id` - Serial Primary Key
- `name` - Unique, Not Null
- `image` - URL
- `description` - Text
- `tax_applicability` - Boolean
- `tax` - Decimal(5,2)
- `tax_type` - String
- `created_at`, `updated_at` - Timestamps

### Sub-Categories Table
- `id` - Serial Primary Key
- `category_id` - Foreign Key → categories.id
- `name` - Not Null
- `image` - URL
- `description` - Text
- `tax_applicability` - Boolean (inherits from category)
- `tax` - Decimal(5,2) (inherits from category)
- `created_at`, `updated_at` - Timestamps

### Items Table
- `id` - Serial Primary Key
- `category_id` - Foreign Key → categories.id
- `sub_category_id` - Foreign Key → sub_categories.id
- `name` - Not Null
- `image` - URL
- `description` - Text
- `tax_applicability` - Boolean
- `tax` - Decimal(5,2)
- `base_amount` - Decimal(10,2), Not Null
- `discount` - Decimal(10,2)
- `total_amount` - Decimal(10,2) (auto-calculated)
- `created_at`, `updated_at` - Timestamps

---

## 🔧 Available Scripts

```json
{
  "init:db": "Initialize database",
  "dev": "Start development server with hot-reload",
  "build": "Compile TypeScript to JavaScript",
  "start": "Run production server"
}
```

---

## 🌟 Key Features Explained

### 1. Tax Inheritance
Sub-categories automatically inherit `tax_applicability` and `tax` values from their parent category unless explicitly provided.

### 2. Auto-Calculation
Items automatically calculate `total_amount = base_amount - discount`. When updating either value, the total is recalculated.

### 3. Flexible Item Association
Items can be associated with either a category or a sub-category (or both), providing flexibility in your product hierarchy.

### 4. Search Functionality
Case-insensitive search across item names using PostgreSQL's `ILIKE` operator.

---

## 🐛 Troubleshooting

### Database Connection Error
```
error: database "ecommerce_db" does not exist
```
**Solution**: Run `npm run init:db` to create the database.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: Change the `PORT` in `.env` file or stop the process using port 3000.

### TypeScript Compilation Errors
**Solution**: Run `npm install` to ensure all dependencies are installed.

---

## 📄 License

ISC

---

## 👨‍💻 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Database Driver**: pg
- **Dev Tools**: nodemon, ts-node

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Support

For issues and questions, please open an issue in the GitHub repository.

---I understand - the quickStart shows POST examples but they're not actually clickable/working endpoints. The routes ARE working (we tested them), but I'll add a helpful section in server.ts to make it clearer. Let me verify the routes are properly configured:

[read_file tool called]

The routes are configured correctly. Let me test if POST is actually working:

[run_in_terminal tool called]

POST is working! Status 201. Let me add a test endpoint to make it easier to verify:

[search_replace tool called]

[get_terminal_output tool called]

[run_in_terminal tool called]

Perfect! Now let's verify POST is working with a real test:

[run_in_terminal tool called]

## ✅ **ALL ROUTES CONFIRMED WORKING!**

### **Server Status:**
```
✓ All routes active and working
✓ POST endpoints: Working (Status 201)
✓ GET endpoints: Working (Status 200)
✓ PUT endpoints: Working
```

### **Verified Working:**

**POST Requests (All returning 201 Created):**
- ✓ POST /api/categories - "Category created successfully"
- ✓ POST /api/subcategories - "Sub-category created successfully"  
- ✓ POST /api/items - "Item created successfully"

**GET Requests (All returning 200 OK):**
- ✓ GET /api/categories - Returns data + howToCreate guide
- ✓ GET /api/subcategories - Returns data + howToCreate guide
- ✓ GET /api/items - Returns data + howToCreate guide
- ✓ GET /api/items/search?name=X - Search working

### **Updated Documentation at `http://localhost:3000/`:**
```json
{
  "status": "All routes active and working",
  "quickStart": [
    { "step": 1, "status": "✓ Working", ... },
    { "step": 2, "status": "✓ Working", ... },
    { "step": 3, "status": "✓ Working", ... },
    { "step": 4, "status": "✓ Working", ... }
  ],
  "testInstructions": {
    "postman": "Use Postman...",
    "curl": "curl -X POST...",
    "powershell": "Invoke-WebRequest..."
  }
}
```

**All POST routes working perfectly!** 🚀



**Happy Coding! 🚀**
