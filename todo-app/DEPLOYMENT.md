# 🚀 Deployment Guide

Complete guide to deploying the Todo List Application to production.

## 📋 Pre-deployment Checklist

- [ ] Test all features locally
- [ ] Update Firebase security rules
- [ ] Set up production Firebase project
- [ ] Configure environment variables
- [ ] Test on mobile/tablet devices
- [ ] Verify Google OAuth is configured
- [ ] Check CORS settings
- [ ] Review error handling
- [ ] Test authentication flows
- [ ] Verify todo CRUD operations

---

## 🌐 Deploy to Vercel (Recommended)

### Step 1: Build Locally
```bash
npm run build
```

### Step 2: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/todo-app.git
git push -u origin main
```

### Step 3: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Select your repository
5. Set environment variables:
   - `REACT_APP_FIREBASE_API_KEY`
   - `REACT_APP_FIREBASE_AUTH_DOMAIN`
   - `REACT_APP_FIREBASE_PROJECT_ID`
   - `REACT_APP_FIREBASE_STORAGE_BUCKET`
   - `REACT_APP_FIREBASE_MESSAGING_SENDER_ID`
   - `REACT_APP_FIREBASE_APP_ID`
   - `REACT_APP_GOOGLE_CLIENT_ID`
6. Click "Deploy"

### Step 4: Configure Firebase
1. In Firebase Console
2. Go to Authentication > Settings > Authorized domains
3. Add your Vercel domain (e.g., `todo-app.vercel.app`)

---

## 🔧 Deploy to Netlify

### Step 1: Build Project
```bash
npm run build
```

### Step 2: Connect to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect GitHub
4. Select repository
5. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `build`

### Step 3: Add Environment Variables
1. Go to Site settings > Build & deploy > Environment
2. Add all `REACT_APP_*` variables

### Step 4: Configure Redirects
Create `public/_redirects` file:
```
/*    /index.html   200
```

### Step 5: Deploy
Click "Deploy"

---

## 🐳 Deploy with Docker

### Step 1: Create Dockerfile
```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build"]
```

### Step 2: Create .dockerignore
```
node_modules
npm-debug.log
build
.git
.gitignore
README.md
.env
```

### Step 3: Build Docker Image
```bash
docker build -t todo-app:latest .
```

### Step 4: Run Container
```bash
docker run -p 3000:3000 \
  -e REACT_APP_FIREBASE_API_KEY=value \
  -e REACT_APP_FIREBASE_AUTH_DOMAIN=value \
  todo-app:latest
```

---

## 🔐 Production Security Checklist

### Firebase Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{todoId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### Environment Variables
- Use `.env` file NOT in version control
- Store secrets in hosting platform's environment settings
- Never log sensitive information
- Rotate keys periodically

### HTTPS
- All Vercel/Netlify deployments use HTTPS by default
- Firebase enforces HTTPS for all APIs
- Custom domains with SSL support

### CORS Configuration
- Firebase handles CORS automatically
- Add authorized domains in Firebase Console
- Test cross-origin requests

---

## 📊 Monitoring & Analytics

### Firebase Console Monitoring
- Authentication usage
- Firestore read/write operations
- Error rates and logs
- Performance metrics

### Error Tracking
Implement error logging service:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: process.env.NODE_ENV,
});
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build
        env:
          REACT_APP_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          # ... other env vars
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 🧪 Pre-deployment Testing

### Manual Testing
- [ ] Test sign up (email & Google)
- [ ] Test login (email & Google)
- [ ] Test logout
- [ ] Create multiple todos
- [ ] Edit todos
- [ ] Delete todos
- [ ] Test filters
- [ ] Check responsive design
- [ ] Test error scenarios
- [ ] Test on slow network

### Automated Testing (Future)
```bash
npm test
```

### Performance Testing
- Lighthouse test: Target 90+ score
- PageSpeed Insights
- Load testing with multiple concurrent users

---

## 📈 Scaling Considerations

### Database Optimization
- Add indexes for frequently queried fields
- Archive old todos periodically
- Implement pagination for large lists

### Caching Strategy
- Browser cache for static assets
- Firebase offline persistence
- Service Worker for offline support

### Load Balancing
- CDN for static assets
- Firebase auto-scaling for backend

---

## 🆘 Troubleshooting Deployment

### Firebase Authentication Not Working
1. Check authorized domains configured
2. Verify OAuth credentials correct
3. Check environment variables loaded
4. Review browser console errors

### Firestore Connection Issues
1. Check security rules permissive in dev
2. Verify database created and enabled
3. Check network connectivity
4. Review Firebase console logs

### Deployment Failures
1. Check build logs for errors
2. Verify all dependencies installed
3. Test build locally first
4. Check environment variables configured

---

## 📚 Performance Optimization

### Code Splitting
```javascript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./components/Dashboard'));

<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

### Image Optimization
- Use WebP format with fallbacks
- Implement lazy loading
- Optimize image dimensions

### Bundle Analysis
```bash
npm install --save-dev source-map-explorer
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

---

## 🎯 Post-deployment

### Monitor Metrics
- User authentication rates
- Feature usage statistics
- Error rates
- Performance metrics

### User Feedback
- Collect user feedback
- Monitor error logs
- Track performance issues
- Plan improvements

### Maintenance
- Regular security updates
- Dependency updates
- Bug fixes
- Feature additions

---

**Version**: 1.0.0  
**Last Updated**: April 2026
