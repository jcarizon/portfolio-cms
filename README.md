# Portfolio CMS

A modern, full-stack portfolio website with a custom CMS built with Next.js 15, NestJS, and PostgreSQL.

## 🚀 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first styling
- **Zustand** - State management
- **React Query** - Server state management
- **Framer Motion** - Animations
- **React Hook Form + Zod** - Form handling & validation

### Backend
- **NestJS** - Node.js framework
- **Prisma** - ORM for PostgreSQL
- **Passport.js** - Authentication (JWT + Google OAuth)
- **Swagger** - API documentation

### Database
- **PostgreSQL** - Primary database

### Deployment
- **Vercel** - Frontend hosting
- **Railway** - Backend & database hosting

## 📁 Project Structure

```
portfolio-cms/
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── features/        # Feature-based modules
│   │   │   ├── portfolio/   # Public portfolio components
│   │   │   └── admin/       # Admin CMS components
│   │   └── shared/          # Shared utilities & types
│   └── ...
├── backend/                  # NestJS application
│   ├── src/
│   │   ├── modules/         # Feature modules
│   │   │   ├── auth/        # Authentication
│   │   │   ├── hero/        # Hero section
│   │   │   ├── about/       # About section
│   │   │   ├── skills/      # Skills section
│   │   │   ├── projects/    # Projects section
│   │   │   ├── experience/  # Experience section
│   │   │   ├── contact/     # Contact section
│   │   │   └── settings/    # Site settings
│   │   └── prisma/          # Database service
│   └── prisma/
│       └── schema.prisma    # Database schema
└── docker-compose.yml       # Development database
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- Docker (for PostgreSQL)
- pnpm or npm

### 1. Start the Database

```bash
docker-compose up -d
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed the database
npm run db:seed

# Start development server
npm run start:dev
```

The API will be available at `http://localhost:4000`
API docs at `http://localhost:4000/api/docs`

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

## 🔐 Default Admin Credentials

After seeding the database:
- **Email:** jhonmarkcarizon@gmail.com
- **Password:** admin123

## 🎨 Features

### Public Portfolio
- [x] Hero section with gradient background
- [x] About section with stats
- [x] Skills section with categories
- [x] Projects showcase
- [x] Experience timeline
- [x] Contact section
- [x] Responsive design
- [x] Smooth animations

### Admin CMS (Coming Soon)
- [ ] Dashboard overview
- [ ] Edit hero section
- [ ] Manage about content
- [ ] Add/edit/delete skills
- [ ] Manage projects
- [ ] Manage experience
- [ ] Contact form submissions
- [ ] Site settings

### Authentication
- [ ] Local login (email/password)
- [ ] Google OAuth
- [ ] JWT token management

## 📝 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/hero | Get hero data | - |
| PUT | /api/hero | Update hero | ✓ |
| GET | /api/about | Get about data | - |
| PUT | /api/about | Update about | ✓ |
| GET | /api/skills | Get all skills | - |
| POST | /api/skills | Create skill | ✓ |
| ... | ... | ... | ... |

## 🚢 Deployment

### Frontend (Vercel)
1. Connect your GitHub repo to Vercel
2. Set environment variables:
   - `NEXT_PUBLIC_API_URL` - Your Railway backend URL

### Backend (Railway)
1. Create a new project on Railway
2. Add PostgreSQL service
3. Deploy the backend from GitHub
4. Set environment variables:
   - `DATABASE_URL` - Railway PostgreSQL URL
   - `JWT_SECRET` - Your secret key
   - `FRONTEND_URL` - Your Vercel frontend URL
   - `GOOGLE_CLIENT_ID` - (Optional) Google OAuth
   - `GOOGLE_CLIENT_SECRET` - (Optional) Google OAuth

## 📄 License

MIT
