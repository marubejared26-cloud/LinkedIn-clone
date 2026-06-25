# Setup Guide

## Prerequisites
- Node.js 18+ (LTS recommended)
- PostgreSQL 14+
- npm or yarn
- Git
- Docker & Docker Compose (optional but recommended)

## Step 1: Database Setup

### Option A: Using Docker (Recommended)
```bash
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379

### Option B: Manual Setup
1. Install PostgreSQL
2. Create database:
   ```bash
   createdb linkedin_clone
   ```

## Step 2: Backend Setup

1. Navigate to backend directory
   ```bash
   cd backend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create `.env` file
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your configuration:
   ```
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/linkedin_clone
   JWT_SECRET=your_super_secret_key_change_this_in_production
   ```

5. Generate Prisma Client
   ```bash
   npm run prisma:generate
   ```

6. Run database migrations
   ```bash
   npm run db:migrate
   ```

7. (Optional) Seed the database with sample data
   ```bash
   npm run db:seed
   ```

8. Start the backend server
   ```bash
   npm run dev
   ```

   Backend runs on `http://localhost:5000`
   Health check: `http://localhost:5000/api/health`

## Step 3: Frontend Setup

1. In a new terminal, navigate to frontend directory
   ```bash
   cd frontend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create `.env.local` file
   ```bash
   cp .env.example .env.local
   ```

4. Update `.env.local` with your URLs:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
   ```

5. Start the development server
   ```bash
   npm run dev
   ```

   Application runs on `http://localhost:3000`

## Step 4: Configuration

### Environment Variables

#### Backend (.env)
```
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/linkedin_clone

# JWT
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d

# AWS S3 (for file uploads)
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_S3_BUCKET=your_bucket_name
AWS_REGION=us-east-1

# Email Service (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@linkedinclone.com

# CORS
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

## Troubleshooting

### Database Connection Issues
- **Error**: `error: connect ECONNREFUSED 127.0.0.1:5432`
  - Solution: Ensure PostgreSQL is running
  - Using Docker: `docker-compose up -d`
  - Check DATABASE_URL in .env

### Port Already in Use
- **Backend (Port 5000)**:
  ```bash
  # Check what's using the port
  lsof -i :5000
  # Kill the process
  kill -9 <PID>
  # Or change PORT in .env
  ```

- **Frontend (Port 3000)**:
  ```bash
  npm run dev -- -p 3001
  ```

### CORS Errors
- Verify `FRONTEND_URL` in backend `.env`
- Check API URLs in frontend `.env.local`
- Ensure both servers are running

### Prisma Issues
- **"Client not found"**: Run `npm run prisma:generate`
- **Migration issues**: Run `npm run db:push` to sync schema

### Dependencies Issues
- Clear node_modules: `rm -rf node_modules package-lock.json`
- Reinstall: `npm install`

## Development Tips

1. **Check logs**: Both frontend and backend print helpful logs
2. **API Testing**: Use Postman or curl to test endpoints
3. **Database**: Use `prisma studio` to view/edit data
   ```bash
   npx prisma studio
   ```
4. **Hot Reload**: Both apps have hot reload enabled

## Production Deployment

### Backend
```bash
cd backend
npm run build
node dist/index.js
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

Update environment variables for production before deploying.
