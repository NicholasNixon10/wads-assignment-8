# Quick Setup Guide

Follow these steps to get the Todo List Application running locally.

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies
```bash
cd c:\wads assignment 8\todo-app
npm install
```

### 2. Configure Firebase
Visit [Firebase Console](https://console.firebase.google.com) and:
1. Create a new project or use existing one
2. Enable Firestore Database (Test mode)
3. Enable Authentication (Email/Password + Google)
4. Get your Web app credentials

### 3. Setup Environment Variables
1. Copy `.env.example` to `.env`:
```bash
copy .env.example .env
```

2. Add your Firebase credentials to `.env`:
```
REACT_APP_FIREBASE_API_KEY=your_value
REACT_APP_FIREBASE_AUTH_DOMAIN=your_value
REACT_APP_FIREBASE_PROJECT_ID=your_value
REACT_APP_FIREBASE_STORAGE_BUCKET=your_value
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_value
REACT_APP_FIREBASE_APP_ID=your_value
REACT_APP_GOOGLE_CLIENT_ID=your_value
```

### 4. Start Development Server
```bash
npm start
```

Open browser to `http://localhost:3000`

## 🔐 Firebase Security Rules

Set up Firestore security rules:

1. Go to Firebase Console > Firestore > Rules
2. Replace with these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Todos collection - users can only access their own todos
    match /todos/{todoId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
```

3. Click "Publish"

## 📝 User Flows

### Sign Up Flow
1. Click "Sign Up" on login page
2. Enter Full Name, Email, and Password
3. Click "Sign Up" or use Google
4. Redirected to Dashboard

### Login Flow
1. Enter Email and Password
2. Click "Sign In" or use Google
3. Redirected to Dashboard

### Create Todo
1. On Dashboard, enter todo title
2. Optionally add description and due date
3. Click "Add Todo"

### Edit Todo
1. Click "Edit" on todo card
2. Modify title, description, or due date
3. Click "Save"

### Delete Todo
1. Click "Delete" on todo card
2. Confirm deletion

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    },
  },
}
```

### Change Fonts
Edit in `tailwind.config.js` and `index.css`

## 🚨 Common Issues & Solutions

### Issue: Firebase credentials not loading
**Solution**: Ensure `.env` file is in root directory and variables start with `REACT_APP_`

### Issue: Google OAuth not working
**Solution**: Check authorized redirect URIs in Google Cloud Console match your app URL

### Issue: Todos not appearing
**Solution**: Check Firestore rules and ensure user is authenticated

### Issue: Page not loading
**Solution**: Check browser console for errors, ensure all dependencies installed

## 📦 Available Scripts

```bash
npm start      # Start development server (port 3000)
npm build      # Build for production
npm test       # Run tests
npm eject      # Eject from create-react-app (irreversible)
```

## ✅ Features Verification

- [ ] User can sign up with email/password
- [ ] User can login with email/password
- [ ] User can login with Google
- [ ] User can create todos
- [ ] User can view todos
- [ ] User can edit todos
- [ ] User can delete todos
- [ ] User can mark todos as complete
- [ ] User can filter todos (all/pending/completed)
- [ ] User can logout
- [ ] Dashboard shows correct stats
- [ ] UI is responsive on mobile/tablet/desktop
- [ ] Error messages display properly

## 🆘 Need Help?

1. **Check the main README.md** for detailed documentation
2. **Firebase Issues**: Review Firebase Console logs
3. **React Issues**: Check browser console (F12)
4. **Network Issues**: Ensure internet connection and Firebase domain accessible

---

Happy Todo-ing! 🎉
