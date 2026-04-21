# Recruitment System - Architecture & Design

## System Architecture

### Overview
The Recruitment System follows a three-tier architecture:

```
┌─────────────────────────────────────────────┐
│           Frontend (React)                  │
│  - React 18 with TypeScript                 │
│  - Vite build tool                          │
│  - React Router for navigation               │
│  - Axios for API calls                      │
└──────────────────┬──────────────────────────┘
                   │ REST API
┌──────────────────┴──────────────────────────┐
│      Backend (Node.js + Express)            │
│  - TypeScript                               │
│  - JWT Authentication                       │
│  - Role-based access control                │
│  - RESTful API                              │
└──────────────────┬──────────────────────────┘
                   │ SQL Queries
┌──────────────────┴──────────────────────────┐
│      Database (SQLite)                      │
│  - Relational data storage                  │
│  - Foreign key constraints                  │
│  - Indexed queries                          │
└─────────────────────────────────────────────┘
```

## Data Flow

### User Registration
```
User Input
   ↓
Frontend Form Validation
   ↓
POST /api/auth/register
   ↓
Backend Validation
   ↓
Password Hashing (bcryptjs)
   ↓
Database Insertion
   ↓
JWT Token Generation
   ↓
Response to Frontend
   ↓
Store Token in localStorage
```

### Job Application
```
Candidate selects Job
   ↓
Click Apply
   ↓
POST /api/applications
   ↓
Backend validates job & candidate
   ↓
Insert Application record
   ↓
Response success
   ↓
Update UI
```

## Database Schema

### Relationships
```
Users (1) ──── (Many) Jobs
           └─ created_by

Candidates (1) ──── (Many) Applications
                └─ job application records

Candidates (1) ──── (Many) Experience
             └─ work history

Candidates (1) ──── (Many) Education
             └─ education history

Jobs (1) ──── (Many) Applications
        └─ job applications
```

## API Structure

### Request/Response Pattern
```json
{
  "success": true,
  "data": { /* resource */ },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

## Authentication Flow

### JWT Token
```
1. User logs in with email/password
2. Password verified against hash
3. JWT created with userId and role
4. Token sent to frontend
5. Token stored in localStorage
6. Token included in Authorization header for protected routes
7. Backend verifies token and extracts userId/role
```

### Protected Routes
- Requires valid JWT token
- Middleware checks token validity
- Role-based access control applied
- Unauthorized requests return 401/403

## Role-Based Access

### Candidate
- Read: Jobs (all), Own applications, Own profile
- Write: Own applications, Own profile

### Recruiter
- Read: Jobs (own), Applications (for own jobs), Candidates
- Write: Jobs (create/edit/delete), Applications (update status)

### Admin
- All access (full read/write to all resources)

## Component Structure (Frontend)

```
App
├── Navbar (Global navigation)
├── Routes
│   ├── Home (Public)
│   ├── LoginPage (Public)
│   ├── RegisterPage (Public)
│   ├── JobsList (Public)
│   ├── JobDetail (Public)
│   └── Dashboard (Protected)
│       ├── For Candidates: Applications overview
│       └── For Recruiters: Jobs & applications management
```

## Middleware Stack (Backend)

```
Request
  ↓
CORS Middleware
  ↓
Body Parser (JSON)
  ↓
Route Handler
  ↓
Auth Middleware (if required)
  ↓
Role Check (if required)
  ↓
Business Logic
  ↓
Database Operation
  ↓
Response
  ↓
Client
```

## Error Handling

### Frontend
- Try-catch blocks in async operations
- Error state management
- User-friendly error messages

### Backend
- Validation before database operations
- Proper HTTP status codes
- Structured error responses

## Security Measures

1. **Password Hashing**: bcryptjs with salt rounds
2. **JWT Authentication**: Secure token-based auth
3. **CORS**: Configured for allowed origins
4. **Role-Based Access**: Middleware enforced
5. **Input Validation**: On backend before DB operations
6. **SQL Injection Prevention**: Parameterized queries with sqlite3
7. **XSS Protection**: React's built-in escaping

## Scalability Considerations

### Current Implementation
- Suitable for small to medium deployments
- Single SQLite database
- Monolithic backend

### Future Improvements
1. Migrate to PostgreSQL for better concurrency
2. Add caching layer (Redis)
3. Implement pagination for large datasets
4. Add database indexing on frequently queried fields
5. Separate concerns into microservices
6. Implement message queue for async operations

## Performance Optimizations

1. **Frontend**
   - Code splitting with React.lazy
   - Image optimization
   - CSS minification

2. **Backend**
   - Database indexes on foreign keys
   - Pagination support
   - Request caching

3. **General**
   - Compression enabled
   - Efficient queries
   - Connection pooling

## Testing Strategy

### Unit Tests
- Business logic validation
- Model operations
- Utility functions

### Integration Tests
- API endpoint testing
- Database operations
- Authentication flow

### E2E Tests
- Complete user workflows
- UI interactions
- Form submissions

## Deployment Architecture

### Development
- Hot reload enabled
- Uncompressed code
- SQLite database locally

### Production
- Compiled TypeScript
- Minified assets
- Environment-based configuration
- Persistent database setup
- Docker containerization support
