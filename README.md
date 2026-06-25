# LinkedIn Clone - Professional Networking Platform

A full-stack LinkedIn-like application built with modern web technologies.

## Tech Stack

### Frontend
- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **UI Components**: Shadcn/ui
- **Real-time**: Socket.io Client

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **Real-time**: Socket.io
- **File Storage**: AWS S3
- **Email**: Nodemailer

## Core Features

### User Management
- ✅ User registration and authentication
- ✅ Profile creation and editing
- ✅ Profile picture and cover image upload
- ✅ User search and discovery
- ✅ Profile viewing
- ✅ Email verification

### Social Features
- ✅ Create, edit, delete posts
- ✅ Like and comment on posts
- ✅ Share posts
- ✅ Follow/Unfollow users
- ✅ Connection requests (pending/accepted/rejected)
- ✅ View user's network

### Messaging
- ✅ One-on-one real-time messaging
- ✅ Real-time notifications via Socket.io
- ✅ Message history
- ✅ Online status
- ✅ Unread message indicators

### Feed
- ✅ Personalized feed
- ✅ Post filtering and sorting
- ✅ Infinite scroll pagination
- ✅ Trending posts
- ✅ Post interactions (like, comment, share)

### Job Listings
- ✅ Post job openings
- ✅ Search and filter jobs
- ✅ Apply to jobs
- ✅ Job recommendations
- ✅ Application tracking
- ✅ View applicants (for job posters)

### Search & Recommendations
- ✅ Full-text search for users, posts, jobs
- ✅ User recommendations based on connections
- ✅ Job recommendations
- ✅ People you may know

## Project Structure

```
linkedin-clone/
├── frontend/               # Next.js application
│   ├── app/              # App router pages
│   ├── components/       # Reusable components
│   ├── lib/              # Utilities (API, socket)
│   ├── store/            # Redux store
│   ├── public/           # Static assets
│   └── package.json
├── backend/                # Express.js API
│   ├── src/
│   │   ├── index.ts      # Entry point
│   │   ├── middleware/   # Express middleware
│   │   ├── routes/       # API routes
│   │   ├── controllers/  # Route handlers
│   │   ├── services/     # Business logic
│   │   ├── utils/        # Utility functions
│   │   ├── types/        # TypeScript types
│   │   └── seeds/        # Database seeds
│   ├── prisma/           # Database schema
│   └── package.json
├── docs/                   # Documentation
│   ├── API.md            # API endpoints
│   └── SETUP.md          # Setup instructions
├── docker-compose.yml      # Docker configuration
└── .gitignore
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn
- Git

### Quick Start

#### 1. Clone the Repository
```bash
git clone https://github.com/marubejared26-cloud/linkedin-clone.git
cd linkedin-clone
```

#### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with your database and other credentials, then:

```bash
npm run db:migrate
npm run dev
```

Backend runs on `http://localhost:5000`

#### 3. Setup Frontend

In a new terminal:

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Frontend runs on `http://localhost:3000`

### Using Docker

Start PostgreSQL and Redis with Docker:

```bash
docker-compose up -d
```

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/linkedin_clone
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_S3_BUCKET=your_bucket_name
AWS_REGION=us-east-1
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

## API Documentation

See [docs/API.md](./docs/API.md) for detailed API endpoint documentation.

## Database Schema

The application uses Prisma ORM with PostgreSQL. See `backend/prisma/schema.prisma` for the complete database schema.

### Key Models
- **User** - User profiles and authentication
- **Post** - User posts and content
- **Comment** - Comments on posts
- **Like** - Post likes
- **Connection** - User connections/networking
- **Follower** - User following relationships
- **Job** - Job listings
- **JobApplication** - Job applications
- **Message** - Direct messaging

## Key Features Implementation Details

### Authentication
- JWT-based authentication
- bcrypt password hashing
- Token refresh mechanism
- Protected routes

### Real-time Features
- Socket.io for real-time messaging
- Online/offline status
- Typing indicators
- Live notifications

### File Uploads
- AWS S3 integration
- Profile picture and cover image uploads
- Image optimization

### Search
- Full-text search using PostgreSQL
- Indexed queries for performance
- Pagination and filtering

## Project Roadmap

- [ ] Video support in posts
- [ ] Articles/blog publishing
- [ ] Advanced recommendation engine
- [ ] Analytics and insights
- [ ] Mobile app (React Native)
- [ ] Payment integration for premium features
- [ ] Video calls and screen sharing
- [ ] Advanced notifications
- [ ] LinkedIn API integration

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@linkedinclone.com or open an issue on GitHub.

## Acknowledgments

- LinkedIn for inspiration
- Next.js and Express.js communities
- All contributors
