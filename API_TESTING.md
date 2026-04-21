# API Testing Guide

## Using cURL

### Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@example.com",
    "password": "password123",
    "name": "John Doe",
    "role": "candidate"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@example.com",
    "password": "password123"
  }'
```

### Get All Jobs
```bash
curl -X GET http://localhost:5000/api/jobs
```

### Create Job (Requires Authentication)
```bash
curl -X POST http://localhost:5000/api/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Senior Developer",
    "description": "We are looking for an experienced developer...",
    "department": "Engineering",
    "location": "New York, NY",
    "salary_min": 100000,
    "salary_max": 150000,
    "employment_type": "full-time",
    "posted_date": "2024-04-21",
    "closing_date": "2024-05-21",
    "status": "open"
  }'
```

### Create Candidate Profile
```bash
curl -X POST http://localhost:5000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "phone": "+1-555-1234",
    "location": "New York, NY",
    "summary": "Experienced full-stack developer",
    "skills": ["JavaScript", "React", "Node.js", "PostgreSQL"]
  }'
```

### Apply for Job
```bash
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": "job_id_here",
    "candidateId": "candidate_id_here",
    "coverLetter": "I am very interested in this position..."
  }'
```

### Get Job Applications
```bash
curl -X GET http://localhost:5000/api/applications/job/job_id_here \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Update Application Status
```bash
curl -X PUT http://localhost:5000/api/applications/application_id_here \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "status": "shortlisted",
    "rating": 4,
    "notes": "Strong technical skills"
  }'
```

## Using Postman

1. Import the API collection (JSON file with all endpoints)
2. Set the base URL to `http://localhost:5000`
3. Add token to authorization header after login
4. Test each endpoint

### Postman Collection Example
See `POSTMAN_COLLECTION.json` for complete collection.

## Using REST Client (VS Code)

Create a `test.http` file:

```http
### Register
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123",
  "name": "Test User",
  "role": "candidate"
}

### Login
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}

### Get Jobs
GET http://localhost:5000/api/jobs

### Get Job Details
GET http://localhost:5000/api/jobs/job_id

### Create Job
POST http://localhost:5000/api/jobs
Content-Type: application/json
Authorization: Bearer token_here

{
  "title": "Developer Position",
  "description": "Looking for developers",
  "department": "Engineering",
  "location": "Remote",
  "salary_min": 80000,
  "salary_max": 120000,
  "employment_type": "full-time",
  "posted_date": "2024-04-21",
  "closing_date": "2024-05-21",
  "status": "open"
}
```

## Testing Flow

1. **Create User** (Register)
   ```
   Register as Recruiter → Get response with user data
   ```

2. **Login**
   ```
   Login with credentials → Get JWT token
   ```

3. **Create Job**
   ```
   Use token → Create job listing
   ```

4. **Register Candidate**
   ```
   Register as Candidate → Get candidate account
   ```

5. **Apply to Job**
   ```
   Use candidate data → Apply to job
   ```

6. **View Applications**
   ```
   Use recruiter token → View job applications
   ```

7. **Update Application**
   ```
   Use recruiter token → Update application status
   ```

## Response Examples

### Success Response
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "candidate",
    "created_at": "2024-04-21T10:00:00Z",
    "updated_at": "2024-04-21T10:00:00Z"
  },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

## Authentication

All protected endpoints require:
- Header: `Authorization: Bearer <token>`
- Token obtained from login endpoint
- Token expires based on JWT_EXPIRY setting (default: 7 days)

## Rate Limiting

Currently not implemented. Consider adding for production:
- express-rate-limit package
- IP-based or token-based limiting
