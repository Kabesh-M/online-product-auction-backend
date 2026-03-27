# Deployment Guide

## Production Deployment Checklist

### Before Deployment
- [ ] Change `JWT_SECRET` to a strong random value
- [ ] Set `NODE_ENV=production` in `.env`
- [ ] Update `MONGODB_URI` with production database
- [ ] Enable CORS only for your frontend domain
- [ ] Add SSL/HTTPS configuration
- [ ] Set up proper logging
- [ ] Test all endpoints thoroughly

### Environment Variables for Production

```env
# Production .env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
DB_NAME=auction_platform_prod
JWT_SECRET=your_very_strong_random_secret_key_here
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
```

## Deployment Options

### Option 1: Heroku (Easiest for Beginners)

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Procfile** (in backend folder)
   ```
   web: node server.js
   ```

4. **Deploy**
   ```bash
   heroku create your-app-name
   heroku config:set MONGODB_URI="your_mongodb_uri"
   heroku config:set JWT_SECRET="your_jwt_secret"
   git push heroku main
   ```

### Option 2: Railway.app

1. **Create account** at railway.app
2. **Connect GitHub repository**
3. **Add environment variables** in dashboard
4. **Deploy** - automatic on push to main

### Option 3: DigitalOcean App Platform

1. **Connect GitHub** to DigitalOcean
2. **Create App**
3. **Select Node.js runtime**
4. **Set environment variables**
5. **Deploy**

### Option 4: AWS (EC2)

1. **Create EC2 instance** (Ubuntu 20.04 or higher)
2. **SSH into instance**
3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
4. **Install MongoDB client tools** (optional)
5. **Clone repository**
6. **Install dependencies**
7. **Setup environment variables**
8. **Use PM2 to manage process**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "auction-api"
   pm2 startup
   pm2 save
   ```
9. **Setup Nginx reverse proxy**
10. **Install SSL certificate** with certbot

### Option 5: Docker

**Create Dockerfile** (in backend folder):
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

**Create docker-compose.yml**:
```yaml
version: '3.8'

services:
  backend:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb+srv://...
      - JWT_SECRET=your_secret
      - NODE_ENV=production
    restart: unless-stopped
```

Run:
```bash
docker-compose up -d
```

## Performance Optimization

### Database Optimization
1. **Create indexes** (already done in models)
2. **Use connection pooling**
3. **Enable caching** for frequently accessed data

### API Optimization
1. **Enable compression**
2. **Implement rate limiting**
3. **Use CDN for static files**

### Add Rate Limiting
```bash
npm install express-rate-limit
```

In `server.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);
```

### Add Compression
```bash
npm install compression
```

In `server.js`:
```javascript
const compression = require('compression');
app.use(compression());
```

## Monitoring and Logging

### Setup Monitoring
1. **Use PM2 Plus** for process monitoring
2. **Setup Sentry** for error tracking
3. **Use New Relic** for performance monitoring

### Add Logging
```bash
npm install winston
```

Create `utils/logger.js`:
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

module.exports = logger;
```

## SSL/HTTPS Setup

### Using Let's Encrypt (Free)
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com
```

### Update server.js for HTTPS
```javascript
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('/etc/letsencrypt/live/yourdomain.com/privkey.pem'),
  cert: fs.readFileSync('/etc/letsencrypt/live/yourdomain.com/fullchain.pem')
};

https.createServer(options, app).listen(443, () => {
  console.log('Server running on https://localhost');
});
```

## Database Backup

### MongoDB Atlas Automatic Backups
- Automatically enabled for M10+ clusters
- Configure retention in MongoDB Atlas dashboard

### Manual Backup
```bash
# Backup
mongodump --uri "your_connection_string"

# Restore
mongorestore --uri "your_connection_string" ./dump
```

## Scaling Considerations

1. **Horizontal Scaling**: Deploy multiple instances behind load balancer
2. **Database Scaling**: Upgrade MongoDB cluster tier as needed
3. **Caching**: Implement Redis for frequently accessed data
4. **CDN**: Use CloudFlare or similar for static content

## Security Best Practices

- ✅ Use HTTPS/TLS
- ✅ Implement rate limiting
- ✅ Validate and sanitize all inputs
- ✅ Use environment variables for secrets
- ✅ Implement proper CORS policy
- ✅ Regular security audits
- ✅ Keep dependencies updated
- ✅ Use helmet.js for security headers

### Add Helmet.js
```bash
npm install helmet
```

In `server.js`:
```javascript
const helmet = require('helmet');
app.use(helmet());
```

## Troubleshooting Deployment

### Common Issues

**"Cannot connect to MongoDB"**
- Check connection string
- Verify IP whitelist in MongoDB Atlas
- Ensure network access from deployment platform

**"Port already in use"**
- Change PORT environment variable
- Kill existing process on port

**"CORS errors"**
- Update CORS_ORIGIN in environment
- Verify frontend URL matches CORS setting

**"Out of memory"**
- Increase server resources
- Implement pagination more strictly
- Add caching layer

## Monitoring Dashboard Setup

Use free services:
- **Uptime Robot**: Monitor endpoint availability
- **Statuscake**: Performance monitoring
- **Datadog**: Free tier for logging

## Automated Deployment

### GitHub Actions CI/CD

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
```

## Post-Deployment Checklist

- [ ] Test all API endpoints
- [ ] Verify database connectivity
- [ ] Check error logging
- [ ] Monitor server resources
- [ ] Review security settings
- [ ] Setup automated backups
- [ ] Configure monitoring alerts
- [ ] Document deployment process
