# Deployment & Scalability

## Local Development

1. Install Node.js, npm, and MongoDB
2. Clone/setup the project
3. Install dependencies: `npm install` in both backend and frontend
4. Start MongoDB
5. Create `.env` in backend with configuration
6. Run `npm start` in backend and frontend

## Docker Deployment

**Backend Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Build and Run:**
```bash
docker build -t task-api .
docker run -p 5000:5000 -e MONGODB_URI=... task-api
```

## Environment Setup

**Backend .env:**
```
MONGODB_URI=mongodb://localhost:27017/task-api
JWT_SECRET=your_strong_secret_key_here
JWT_EXPIRE=7d
PORT=5000
```

**Production Notes:**
- Use strong JWT_SECRET (32+ characters)
- Use MongoDB Atlas for cloud database
- Set HTTPS/SSL certificates
- Enable CORS only for your domain
- Use strong database passwords

## Database Optimization

**Indexes:**
- userId on tasks (for user's tasks lookup)
- status on tasks (for filtering)
- email on users (unique index)

**Pagination:**
- Implement limit/offset for large datasets
- Default limit: 20 items per page

## Performance Tips

1. **Caching**: Add Redis for session/stats caching
2. **CDN**: Serve static frontend assets from CDN
3. **Database**: Regular backups and monitoring
4. **Compression**: Enable gzip compression
5. **Rate Limiting**: Prevent abuse of APIs

## Scaling Approaches

**Vertical Scaling:**
- Increase server resources (CPU, RAM)
- Upgrade database server
- Works for initial growth

**Horizontal Scaling:**
- Load balancer (nginx, HAProxy)
- Multiple backend instances
- Shared MongoDB/Redis
- Sticky sessions for JWT

**Microservices (Future):**
- Auth service
- Task service
- Admin service
- Separate databases

## Security Checklist

- [ ] Use HTTPS/SSL
- [ ] Strong JWT_SECRET
- [ ] Rate limiting on APIs
- [ ] Input validation
- [ ] SQL/NoSQL injection prevention
- [ ] CORS properly configured
- [ ] Password hashing (bcryptjs)
- [ ] Secure headers (Helmet.js)
- [ ] Logging and monitoring
- [ ] Regular updates and patches

## Monitoring

**Key Metrics:**
- API response time
- Database query time
- Error rate
- Active users
- Task creation rate

**Tools:**
- PM2 for process management
- New Relic or Datadog for monitoring
- ELK Stack for logging

## Backup Strategy

- Daily automated MongoDB backups
- Store backups in cloud (S3, GCS)
- Test restore process regularly
- Keep 30 days of backups

## Testing Before Production

1. Load testing (simulate multiple users)
2. Stress testing (high traffic)
3. Security testing
4. Database failover testing
5. Backup recovery testing
6. API endpoint testing
7. Frontend responsiveness

## Production Deployment Checklist

- [ ] All environment variables set
- [ ] Database backups configured
- [ ] Monitoring tools enabled
- [ ] Error logging setup
- [ ] SSL certificates installed
- [ ] Rate limiting enabled
- [ ] CORS configured
- [ ] Load testing completed
- [ ] Documentation updated
- [ ] Team trained on deployment

## Cost Estimation

**Minimal Setup:**
- Small VPS: RS.500-1000/month
- MongoDB Atlas (free tier): RS.0
- Total: RS.500-1000/month

**Production Setup:**
- Medium VPS: RS.2000-5000/month
- MongoDB Atlas (M10): RS.10000/month
- CDN: RS.0-2000/month
- Monitoring: RS.0-5000/month
- Total: RS.12000-22000/month

**Enterprise Setup:**
- Load balancers
- Multiple servers
- Managed database
- Full monitoring
- Total: RS.50000+/month

