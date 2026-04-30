# Todo List Application

A full-featured Todo List application built with React and Firebase, featuring user authentication (OAuth + Email/Password), CRUD operations, and a professional responsive UI.

## 🚀 Features

### ✅ Core Features
- **CRUD Operations**: Create, Read, Update, and Delete todos
- **Real-time Sync**: Todos update in real-time across all sessions
- **Task Management**: 
  - Add title, description, and due dates
  - Mark todos as complete/incomplete
  - Edit existing todos
  - Delete todos with confirmation

### 🔐 Authentication
- **Google OAuth Integration**: One-click login with Google
- **Email/Password Authentication**: Traditional signup and login
- **Password Recovery**: Forgot password functionality
- **Session Persistence**: Stay logged in across sessions
- **User Profiles**: Display user information on dashboard

### 🎨 User Interface
- **Professional Design**: Clean, modern, and intuitive interface
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Gradient Backgrounds**: Beautiful gradient color schemes
- **Error Handling**: User-friendly error messages and validations
- **Loading States**: Visual feedback during async operations
- **Dashboard Stats**: View total, completed, and pending todos at a glance

### 📊 Additional Features
- **Filter Todos**: View all, completed, or pending todos
- **Sort by Date**: Todos sorted by creation date (newest first)
- **Overdue Indicators**: Visual indication for overdue tasks
- **Protected Routes**: Secure dashboard access for authenticated users

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore + Authentication)
- **HTTP Client**: Axios
- **State Management**: React Context API

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js (v14 or higher)
- npm or yarn package manager
- A Google Cloud Project with OAuth enabled
- A Firebase Project

## 🔧 Firebase Setup

### 1. Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project" and follow the setup wizard
3. Enable Firestore Database (Start in Test Mode)
4. Enable Firebase Authentication with Email/Password and Google providers

### 2. Get Firebase Credentials
1. In Firebase Console, go to Settings (gear icon)
2. Select "Project Settings"
3. Under "Your apps", select Web app
4. Copy the Firebase config object

### 3. Setup Google OAuth
1. In Firebase Console, go to Authentication > Sign-in method
2. Enable Google sign-in
3. Set authorized redirect URIs for your application

## 💻 Installation & Setup

### Step 1: Clone or Download the Project
```bash
cd todo-app
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
1. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

2. Add your Firebase and Google OAuth credentials:
```
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

### Step 4: Start the Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📁 Project Structure

```
todo-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.js              # Login page with email/password & Google OAuth
│   │   ├── Signup.js             # Signup page with validation
│   │   ├── ForgotPassword.js      # Password reset functionality
│   │   ├── Dashboard.js          # Main todo dashboard
│   │   ├── AddTodoForm.js        # Form to add new todos
│   │   ├── TodoList.js           # List of todos with filters
│   │   ├── TodoItem.js           # Individual todo component
│   │   └── ProtectedRoute.js     # Protected route wrapper
│   ├── context/
│   │   ├── AuthContext.js        # Authentication context & hooks
│   │   └── TodoContext.js        # Todo management context & hooks
│   ├── firebase/
│   │   └── config.js             # Firebase configuration
│   ├── pages/
│   │   ├── Home.js               # Landing page
│   │   └── NotFound.js           # 404 error page
│   ├── App.js                    # Main app component with routes
│   ├── index.js                  # React entry point
│   └── index.css                 # Global styles with Tailwind
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── package.json                  # Project dependencies
├── tailwind.config.js            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
└── README.md                     # This file
```

## 🎯 Key Components

### AuthContext (src/context/AuthContext.js)
Manages user authentication with methods:
- `signup()` - Create new user account
- `login()` - Sign in with email/password
- `loginWithGoogle()` - Sign in with Google OAuth
- `logout()` - Sign out user
- `resetPassword()` - Send password reset email
- `updateUserPassword()` - Update password

### TodoContext (src/context/TodoContext.js)
Manages todos with methods:
- `addTodo()` - Create new todo
- `updateTodo()` - Edit existing todo
- `deleteTodo()` - Remove todo
- `toggleTodo()` - Mark as complete/incomplete
- `getStats()` - Get todo statistics

## 🔒 Error Handling

The application includes comprehensive error handling:
- **Firebase Authentication Errors**: Mapped to user-friendly messages
- **Validation Errors**: Clear feedback on form inputs
- **Network Errors**: Displayed in error alerts
- **Firestore Operations**: Error handling for database operations
- **Protected Routes**: Redirect unauthenticated users to login

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile devices (< 640px)
- Tablets (640px - 1024px)
- Desktop screens (> 1024px)

## 🚀 Deployment

### Deploy to Vercel (Recommended for Next.js)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy

### Deploy to Netlify
1. Build the project: `npm run build`
2. Connect to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Add environment variables
6. Deploy

## 🔐 Security Notes

1. **Firebase Security Rules**: Update Firestore rules to restrict data access:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
  }
}
```

2. **Environment Variables**: Never commit `.env` file to version control
3. **Authentication**: All API calls are authenticated via Firebase
4. **Data Validation**: Input validation on both client and server

## 🐛 Troubleshooting

### Firebase Configuration Errors
- Ensure all environment variables are correctly set
- Check Firebase project settings in console
- Verify API keys are valid

### Google OAuth Issues
- Ensure authorized redirect URIs are configured
- Check Google Cloud Console OAuth settings
- Verify client ID matches in `.env`

### CORS Errors
- Firebase handles CORS automatically
- Ensure correct Firebase domain configuration

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Router Documentation](https://reactrouter.com)

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review Firebase and React documentation
3. Create an issue in the repository

---

**Built with ❤️ using React and Firebase**
