# Recruitment System

A comprehensive full-stack recruitment management system built with Node.js, React, and SQLite. This system enables recruiters to post jobs, candidates to apply for positions, and admins to manage the entire recruitment process.

## 🚀 Features

### For Candidates
- Browse available job listings
- Search and filter jobs by title, department, location, and status
- Apply for jobs with optional cover letters
- Track application status
- Manage profile with experience and education details
- View all submitted applications

### For Recruiters
- Post new job listings
- Manage job postings (edit/delete)
- View applications for posted jobs
- Rate and review candidates
- Update application status
- Generate application statistics

### For Admins
- Full system access
- Monitor all jobs and applications
- Generate reports
- Manage user accounts

## 📁 Project Structure

```
Recruitment System/
├── backend/                      # Node.js Express server
│   ├── src/
│   │   ├── database/            # Database configuration and initialization
│   │   ├── models/              # Data models (Job, Candidate, Application)
│   │   ├── routes/              # API routes
│   │   ├── middleware/          # Authentication middleware
│   │   ├── utils/               # Utility functions
│   │   ├── controllers/         # Business logic controllers
│   │   └── index.ts             # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/                     # React application
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   ├── pages/               # Page components
│   │   ├── services/            # API services
│   │   ├── context/             # React context (Auth)
│   │   ├── types/               # TypeScript types
│   │   ├── styles/              # CSS stylesheets
│   │   ├── App.tsx              # Main App component
│   │   └── main.tsx             # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .env.example
│
├── shared/                       # Shared types
│   └── types.ts                 # Shared TypeScript interfaces
│
└── package.json                 # Root package.json (monorepo)
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: SQLite3
- **Authentication**: JWT + bcryptjs
- **HTTP Client**: Axios

### Frontend
- **Library**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Router**: React Router v6
- **HTTP Client**: Axios
- **State Management**: React Context + Zustand

### Shared
- TypeScript interfaces for type safety across the stack

## 🔧 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The backend server will start on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend will start on `http://localhost:3000`

### Run Both Together

From the root directory:

```bash
npm install
npm run dev
```

This will start both backend and frontend concurrently.

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (Recruiter/Admin)
- `PUT /api/jobs/:id` - Update job (Recruiter/Admin)
- `DELETE /api/jobs/:id` - Delete job (Recruiter/Admin)

### Candidates
- `GET /api/candidates` - Get all candidates
- `GET /api/candidates/:id` - Get candidate profile
- `POST /api/candidates` - Create candidate profile
- `PUT /api/candidates/:id` - Update candidate profile
- `POST /api/candidates/:id/experience` - Add work experience
- `POST /api/candidates/:id/education` - Add education

### Applications
- `GET /api/applications/job/:jobId` - Get applications for a job
- `GET /api/applications/candidate/:candidateId` - Get candidate applications
- `POST /api/applications` - Submit job application
- `PUT /api/applications/:id` - Update application status
- `GET /api/applications/stats/:jobId` - Get job application statistics

## 🔐 User Roles

### Candidate
- View job listings
- Apply for jobs
- Manage personal profile

### Recruiter
- Post jobs
- View applications
- Rate candidates
- Manage job postings

### Admin
- Full system access
- Monitor all activities
- User management

## 🗄️ Database Schema

### Users Table
- id (PK)
- email (UNIQUE)
- password_hash
- role (admin, recruiter, candidate)
- name
- timestamps

### Jobs Table
- id (PK)
- title, description, department
- location, salary_min, salary_max
- employment_type, status
- created_by (FK to users)
- timestamps

### Candidates Table
- id (PK)
- email, first_name, last_name
- phone, location, summary
- skills (JSON), resume_url
- timestamps

### Applications Table
- id (PK)
- job_id (FK), candidate_id (FK)
- status, cover_letter
- rating, notes
- timestamps

### Experience Table
- id (PK)
- candidate_id (FK)
- company, position, description
- start_date, end_date, current

### Education Table
- id (PK)
- candidate_id (FK)
- institution, degree
- field_of_study, graduation_date

## 🚀 Deployment

### Backend
The backend can be deployed to platforms like:
- Heroku
- Railway
- Fly.io
- Azure App Service
- AWS EC2

### Frontend
The frontend can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Azure Static Web Apps

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DATABASE_PATH=./recruitment.db
JWT_SECRET=your_secret_key
JWT_EXPIRY=7d
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## 🧪 Testing

To run tests:

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For support, email support@recruitmentesystem.com or open an issue in the repository.

## 🎯 Future Enhancements

- [ ] Email notifications for applications
- [ ] Interview scheduling system
- [ ] Advanced analytics and reporting
- [ ] Resume parsing and matching
- [ ] Video interview integration
- [ ] Skill assessment tests
- [ ] Real-time notifications
- [ ] Mobile app version
- [ ] Multi-language support
- [ ] Custom branding for companies
