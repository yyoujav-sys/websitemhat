# Quick Start Guide - เอ็ม หัตถ์เทพ

## Local Development Setup

### 1. Clone Repository

```bash
git clone <your-github-repo-url>
cd mhaththep-amulet
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Setup Database (Local)

#### Option A: Using Docker (Recommended)

```bash
# Start MySQL container
docker run --name mysql-mhaththep \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=mhaththep_amulet \
  -p 3306:3306 \
  -d mysql:8.0

# Wait for MySQL to be ready (30 seconds)
sleep 30

# Run migrations
pnpm db:push
```

#### Option B: Using Local MySQL

```bash
# Create database
mysql -u root -p -e "CREATE DATABASE mhaththep_amulet;"

# Run migrations
pnpm db:push
```

### 4. Setup Environment Variables

```bash
# Copy example file
cp .env.example .env.local

# Edit .env.local with your local database URL
# DATABASE_URL=mysql://root:root@localhost:3306/mhaththep_amulet
```

### 5. Start Development Server

```bash
pnpm dev
```

Server จะรัน on `http://localhost:3000`

## Project Structure

```
mhaththep-amulet/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── lib/           # Utilities & data
│   │   ├── App.tsx        # Routes
│   │   └── index.css      # Global styles
│   └── index.html
├── server/                # Express Backend
│   ├── routers.ts         # tRPC procedures
│   ├── db.ts              # Database queries
│   └── _core/             # Framework code
├── drizzle/               # Database schema
│   └── schema.ts
├── shared/                # Shared types
├── DEPLOYMENT.md          # Production deployment guide
└── package.json
```

## Key Features

### Frontend (Public Pages)

- **Home** (`/`) - Hero + Featured products
- **Products** (`/products`) - Product listing
- **Product Detail** (`/products/:id`) - Single product with LINE contact
- **Other Products** (`/products/others`) - Alternative products
- **Certified Amulets** (`/certified-amulets`) - Certification info
- **About** (`/about`) - Company info

### Admin Dashboard

- **Access**: `http://localhost:3000/admin`
- **Password**: `Laline1812@`
- **Features**:
  - View all products
  - Add new product
  - Edit existing product
  - Delete product
  - Set product flags (Featured, New, Hot Deal, Promotion)

## Database Schema

### Products Table

```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE NOT NULL,      -- e.g., MHT-25297
  name TEXT NOT NULL,                     -- Product name
  monk VARCHAR(255),                      -- Monk name
  temple VARCHAR(255),                    -- Temple name
  type VARCHAR(255),                      -- Type/Category
  material VARCHAR(255),                  -- Material
  province VARCHAR(255),                  -- Province
  year VARCHAR(10),                       -- Year (Buddhist Era)
  category VARCHAR(255),                  -- Category
  image LONGTEXT,                         -- Image URL
  lineUrl VARCHAR(500),                   -- LINE contact URL
  isFeatured TINYINT DEFAULT 0,          -- Featured flag
  isNew TINYINT DEFAULT 0,                -- New flag
  isHotDeal TINYINT DEFAULT 0,           -- Hot deal flag
  isPromotion TINYINT DEFAULT 0,         -- Promotion flag
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

## Common Tasks

### Add a New Product

1. Go to `http://localhost:3000/admin`
2. Enter password: `Laline1812@`
3. Click "เพิ่มสินค้า" button
4. Fill in product details:
   - Code (e.g., MHT-25343)
   - Name
   - Monk, Temple, Type, Material, Province, Year
   - Image URL
   - LINE URL
   - Check flags as needed
5. Click "เพิ่มสินค้า" to save

### Edit a Product

1. In Admin Dashboard, find the product in the table
2. Click the edit icon (pencil)
3. Modify details
4. Click "บันทึกการแก้ไข" to save

### Delete a Product

1. In Admin Dashboard, find the product
2. Click the delete icon (trash)
3. Confirm deletion

## API Endpoints

### tRPC Routes

All API calls go through `/api/trpc/*`

**Public:**
- `products.list` - Get all products
- `products.getByCode` - Get product by code

**Admin (via Admin Dashboard):**
- `products.create` - Add product
- `products.update` - Edit product
- `products.delete` - Delete product

## Styling

- **Theme**: Dark Luxury Antiquarian
- **Colors**: 
  - Background: `#0a0a0a` (black)
  - Gold accent: `#c9a227`
  - Light text: `#f0e8d8`
- **Fonts**:
  - Display: Playfair Display
  - Thai: Noto Sans Thai / Noto Serif Thai
  - Mono: JetBrains Mono

## Testing

```bash
# Run unit tests
pnpm test

# Watch mode
pnpm test -- --watch
```

## Build for Production

```bash
# Build frontend + backend
pnpm build

# Output:
# - client/dist/     (static files)
# - dist/            (server bundle)

# Start production server
NODE_ENV=production node dist/index.js
```

## Troubleshooting

### Port 3000 already in use

```bash
# Use different port
PORT=3001 pnpm dev

# Or kill existing process
lsof -i :3000
kill -9 <PID>
```

### Database connection error

```bash
# Check MySQL is running
mysql -u root -p -e "SELECT 1;"

# Check DATABASE_URL in .env.local
# Format: mysql://username:password@host:port/database
```

### Migrations failed

```bash
# Reset and retry
rm -rf drizzle/migrations/*
pnpm db:push
```

## Next Steps

1. **Add Products** - Use Admin Dashboard to populate database
2. **Deploy** - See `DEPLOYMENT.md` for production setup
3. **Custom Domain** - Set up `เอ็มหัตถ์เทพ.com` DNS

## Support

For issues or questions, check:
- `DEPLOYMENT.md` - Production deployment guide
- GitHub Issues
- LINE contact

---

**Happy coding! 🚀**
