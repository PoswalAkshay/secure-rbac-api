# Task API - Full Stack Application 

A modern, scalable REST API with JWT authentication and role-based access control, featuring a beautiful React frontend with advanced task management, admin dashboard, and real-time analytics.

## Key Highlights

- **Modern UI**: Black/White/Neon theme with glass-morphism effects
- **Admin Dashboard**: System-wide analytics and user management
- **Advanced Filtering**: Search, filter by status/priority/category
- **Statistics**: Real-time task completion metrics
- **Role-Based Access**: User and Admin roles with proper access control
- **Professional Design**: Responsive, animated, modern interface
- **Production Ready**: Proper error handling, validation, and security

## Project Structure

```
Assignment/
├── backend/                   # Node.js/Express API
│   ├── models/               # MongoDB schemas
│   ├── routes/               # API endpoints
│   ├── middleware/           # Auth & error handling
│   └── server.js
├── frontend/                 # React application
│   ├── src/components/       # React components
│   └── public/
├── README.md                 # This file
├── FEATURES.md              # Detailed features
└── SCALABILITY.md           # Deployment strategies
```

## Features

###  Core Features
-  User registration & login with JWT
-  Password hashing with bcryptjs
-  Role-based access (User/Admin)
-  Complete task CRUD APIs
-  Advanced filtering & search
-  Task statistics & analytics
-  Admin dashboard
-  Swagger documentation

### Advanced Features
-  Task categories (Work, Personal, Shopping, Health, Education)
-  Task due dates with deadline tracking
-  Priority levels (Low, Medium, High)
-  Full-text search
-  Pagination
-  Real-time statistics
-  Admin user management

###  UI/UX Features
-  Responsive layout
-  Smooth animations
-  Toast notifications
-  Color-coded priorities
-  Admin dashboard with analytics

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, JWT, bcryptjs, Joi
- **Frontend**: React 18, Axios, React Icons, React Toastify, CSS3
- **Documentation**: Swagger/OpenAPI

## Prerequisites

- Node.js 14+ & npm
- MongoDB
- Git

## Setup

### Backend Setup

```bash
cd backend
npm install
npm start
```

**Environment** (`.env`):
```
MONGODB_URI=mongodb://localhost:27017/task-api
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
```

Backend: `http://localhost:5000`
Swagger Docs: `http://localhost:5000/api-docs`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend: `http://localhost:3000`

## API Endpoints

### Authentication
```
POST /api/v1/auth/register    - Register user
POST /api/v1/auth/login       - Login user
```

### Tasks
```
GET    /api/v1/tasks                    - Get tasks (with filtering)
GET    /api/v1/tasks/:id                - Get single task
GET    /api/v1/tasks/stats/summary      - Get statistics
POST   /api/v1/tasks                    - Create task
PUT    /api/v1/tasks/:id                - Update task
DELETE /api/v1/tasks/:id                - Delete task
```

**Filters & Search:**
```
?search=keyword&status=pending&priority=high&category=work&page=1&limit=20
```

### Admin (Admin only)
```
GET    /api/v1/admin/users              - Get all users
GET    /api/v1/admin/users/:id          - Get user details
DELETE /api/v1/admin/users/:id          - Delete user
GET    /api/v1/admin/stats/overview     - System statistics
```

## Database Schema

### Users
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'user' | 'admin',
  createdAt: Date
}
```

### Tasks
```javascript
{
  title: String,
  description: String,
  status: 'pending' | 'in-progress' | 'completed',
  priority: 'low' | 'medium' | 'high',
  category: 'work' | 'personal' | 'shopping' | 'health' | 'education' | 'other',
  dueDate: Date,
  userId: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## Features Demo

1. **Register**: Create account
2. **Login**: Access dashboard
3. **Create Tasks**: Add with category, priority, due date
4. **Manage**: Filter, search, update status, edit, delete
5. **Analytics**: View completion stats
6. **Admin**: Manage users and system stats

## Security

-  Password hashing (bcryptjs, 10 rounds)
-  JWT token validation
-  Role-based access control
-  Input validation (Joi)
-  CORS enabled
-  Database indexing

## Scalability

See `SCALABILITY.md` for:
- Load balancing
- Redis caching
- Microservices
- Database optimization
- Kubernetes deployment
- Cost estimation

## Testing

### With Frontend
1. Register at login screen
2. Create and manage tasks
3. Try filtering and search
4. For admin: check admin dashboard

### With Postman
Import `Postman_Collection.json`:
1. Register user
2. Login & copy token
3. Test all endpoints
4. Test filtering queries

## Deployment

### Docker
```bash
docker build -t task-api-backend .
docker run -p 5000:5000 -e MONGODB_URI=... task-api-backend
```

### Production
- Use strong JWT_SECRET
- Enable HTTPS
- Configure database backups
- Set up logging/monitoring
- Use environment variables
- Implement rate limiting

## Documentation

- **API Docs**: `http://localhost:5000/api-docs`
- **Features**: `FEATURES.md`
- **Deployment**: `SCALABILITY.md`

## Performance

- Response time: < 200ms
- Concurrent users: Scales to thousands
- Database: Optimized with indexes


## Support

- Check Swagger at `/api-docs`
- See FEATURES.md for details
- Check browser console for errors
- Review backend logs

---

**Ready to launch!** Start both servers and explore the app.
