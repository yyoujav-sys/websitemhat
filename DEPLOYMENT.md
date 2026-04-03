# เอ็ม หัตถ์เทพ - Production Deployment Guide

## ภาพรวม

เว็บไซต์นี้เป็น **React 19 + Express + MySQL + tRPC** application พร้อมสำหรับ production deployment

## ข้อกำหนดเบื้องต้น

- **Node.js**: v22.13.0 ขึ้นไป
- **Database**: MySQL 8.0+ หรือ TiDB
- **Environment**: Linux/macOS/Windows

## ขั้นตอน Deployment

### 1. Clone Repository

```bash
git clone <your-github-repo-url>
cd mhaththep-amulet
```

### 2. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.production` ในรูท directory:

```env
# Database
DATABASE_URL=mysql://username:password@host:3306/mhaththep_amulet

# Server
NODE_ENV=production
PORT=3000

# JWT Secret (สำหรับ session)
JWT_SECRET=your-super-secret-key-here-min-32-chars

# Optional: Analytics (ถ้าใช้ Manus Analytics)
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=your-website-id
```

### 3. ติดตั้ง Dependencies

```bash
pnpm install
```

### 4. ตั้งค่า Database

#### ตัวเลือก A: ใช้ Drizzle Kit (แนะนำ)

```bash
# Generate migrations
pnpm db:push

# This will:
# 1. Generate migration files
# 2. Apply migrations to production database
```

#### ตัวเลือก B: Manual SQL

ถ้าต้องการตั้งค่า database เอง:

```sql
-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name TEXT NOT NULL,
  monk VARCHAR(255),
  temple VARCHAR(255),
  type VARCHAR(255),
  material VARCHAR(255),
  province VARCHAR(255),
  year VARCHAR(10),
  category VARCHAR(255),
  image LONGTEXT,
  lineUrl VARCHAR(500),
  isFeatured TINYINT DEFAULT 0,
  isNew TINYINT DEFAULT 0,
  isHotDeal TINYINT DEFAULT 0,
  isPromotion TINYINT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create users table (for potential future auth)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  openId VARCHAR(64) NOT NULL UNIQUE,
  name TEXT,
  email VARCHAR(320),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. Build Application

```bash
pnpm build
```

Output จะสร้าง:
- `dist/` - Server bundle (Node.js)
- `client/dist/` - Frontend static files

### 6. Start Production Server

```bash
# Option A: Direct Node
NODE_ENV=production node dist/index.js

# Option B: Using PM2 (recommended)
pm2 start dist/index.js --name "mhaththep-amulet"
```

Server จะรัน on `http://localhost:3000` (หรือ port ที่กำหนดใน `.env`)

## Deployment Platforms

### Railway.app

```bash
# 1. Create Railway project
# 2. Connect GitHub repo
# 3. Set environment variables in Railway dashboard
# 4. Railway จะ auto-detect Node.js app และ build/deploy

# Build command: pnpm build
# Start command: NODE_ENV=production node dist/index.js
```

### Render.com

```bash
# 1. Create Web Service
# 2. Connect GitHub repo
# 3. Set environment variables
# 4. Build command: pnpm build
# 5. Start command: NODE_ENV=production node dist/index.js
```

### Vercel (Frontend only)

**หมายเหตุ:** Vercel ไม่รองรับ Node.js backend ที่มี database connection ระยะยาว ใช้ Railway หรือ Render แทน

### Docker Deployment

สร้างไฟล์ `Dockerfile`:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY . .

RUN pnpm build

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "dist/index.js"]
```

Build and run:

```bash
docker build -t mhaththep-amulet .
docker run -p 3000:3000 \
  -e DATABASE_URL="mysql://user:pass@db:3306/mhaththep_amulet" \
  -e JWT_SECRET="your-secret" \
  mhaththep-amulet
```

## Admin Dashboard Access

หลังจาก deployment สำเร็จ:

1. ไปที่ `https://yourdomain.com/admin`
2. ใส่รหัสผ่าน: `Laline1812@`
3. สามารถเพิ่ม/ลบ/แก้ไขสินค้าได้

## API Endpoints

### Public Endpoints

- `GET /api/trpc/products.list` - ดึงรายชื่อสินค้าทั้งหมด
- `GET /api/trpc/products.getByCode?input={"code":"MHT-25297"}` - ดึงสินค้าตาม code

### Admin Endpoints (ผ่าน Admin Dashboard)

- `POST /api/trpc/products.create` - เพิ่มสินค้า
- `POST /api/trpc/products.update` - แก้ไขสินค้า
- `POST /api/trpc/products.delete` - ลบสินค้า

## Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED
```

**วิธีแก้:**
- ตรวจสอบ `DATABASE_URL` ถูกต้อง
- ตรวจสอบ MySQL server กำลังรัน
- ตรวจสอบ firewall rules

### Build Fails

```bash
# Clear cache and rebuild
rm -rf dist node_modules
pnpm install
pnpm build
```

### Port Already in Use

```bash
# ใช้ port อื่น
PORT=3001 node dist/index.js

# หรือ kill process ที่ใช้ port 3000
lsof -i :3000
kill -9 <PID>
```

## Performance Optimization

### 1. Enable Gzip Compression

ตั้งค่าใน reverse proxy (nginx/Apache):

```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
gzip_min_length 1000;
```

### 2. Cache Static Assets

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
```

### 3. Database Connection Pooling

ตั้งค่าใน `.env`:

```env
DATABASE_URL=mysql://user:pass@host/db?connectionLimit=10
```

## Monitoring

### Logs

```bash
# Check application logs
tail -f /var/log/mhaththep-amulet/app.log

# With PM2
pm2 logs mhaththep-amulet
```

### Health Check

```bash
curl http://localhost:3000/
```

## Backup & Recovery

### Database Backup

```bash
# MySQL dump
mysqldump -u username -p database_name > backup.sql

# Restore
mysql -u username -p database_name < backup.sql
```

## SSL/TLS Certificate

ใช้ Let's Encrypt (แนะนำ):

```bash
# ด้วย Certbot
sudo certbot certonly --standalone -d yourdomain.com

# Configure nginx to use certificate
ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
```

## Support & Issues

สำหรับปัญหาเพิ่มเติม ติดต่อผ่าน LINE หรือ GitHub Issues

---

**Last Updated:** April 3, 2026
