# Recruitment System - Getting Started Guide

## Quick Start

### 1. Install Dependencies

From the root directory:
```bash
npm install
```

This will install dependencies for both backend and frontend using the monorepo setup.

### 2. Configure Environment Variables

Backend:
```bash
cd backend
cp .env.example .env
```

Frontend:
```bash
cd frontend
cp .env.example .env
```

### 3. Start Development Servers

From the root directory:
```bash
npm run dev
```

Or run them separately:
```bash
# Terminal 1 - Backend
npm run backend

# Terminal 2 - Frontend
npm run frontend
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Default Users (for testing)

Register new users through the application interface:

1. **Candidate Account**
   - Register with role: Candidate
   - Browse jobs and apply

2. **Recruiter Account**
   - Register with role: Recruiter
   - Post jobs and manage applications

3. **Admin Account**
   - Register with role: Admin
   - Full system access

## Key Features to Try

### As a Candidate
1. Register as a candidate
2. Go to "Jobs" page
3. Search and filter jobs
4. Click on a job to view details
5. Apply for jobs
6. Check "Dashboard" to see applications

### As a Recruiter
1. Register as a recruiter
2. Go to "Dashboard"
3. Create new jobs
4. View applications for your jobs
5. Rate and manage applications

### As an Admin
1. Register as an admin
2. Full access to all features

## Project Commands

### Root Level
```bash
npm run dev           # Start both backend and frontend
npm run backend       # Start only backend
npm run frontend      # Start only frontend
npm run build         # Build both packages
npm run start         # Start production server
npm test             # Run all tests
```

### Backend
```bash
cd backend
npm run dev           # Start development server
npm run build         # Compile TypeScript
npm run start         # Run compiled code
npm run db:migrate    # Run database migrations
npm test             # Run backend tests
```

### Frontend
```bash
cd frontend
npm run dev           # Start development server
npm run build         # Build for production
npm run preview       # Preview production build
npm test             # Run frontend tests
```

## Database

- SQLite database is automatically created at `backend/recruitment.db` on first run
- All tables are created automatically during initialization
- Data persists across server restarts

## Troubleshooting

### Port Already in Use
- Backend (5000): `npm run backend -- --port 5001`
- Frontend (3000): Change port in `frontend/vite.config.ts`

### CORS Issues
- Ensure `CORS_ORIGIN` in backend `.env` matches frontend URL
- Default: `http://localhost:3000`

### Database Issues
- Delete `backend/recruitment.db` to reset database
- Restart backend server

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **TypeScript**: Full type safety across the stack
3. **API Testing**: Use the provided API endpoints with Postman or curl
4. **Debugging**: Browser DevTools for frontend, console for backend

## Next Steps

1. Customize styling in `frontend/src/styles/`
2. Add more features to routes and models
3. Implement additional validation
4. Add email notifications
5. Set up CI/CD pipeline
6. Deploy to production

## Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review the API endpoints section
3. Check browser console for frontend errors
4. Check terminal output for backend errors
