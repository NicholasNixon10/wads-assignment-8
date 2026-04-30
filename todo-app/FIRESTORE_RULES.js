// Firebase Firestore Security Rules
// Paste this into Firebase Console > Firestore > Rules

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Todos collection - Users can only access their own todos
    match /todos/{todoId} {
      // Allow read and write only if the user owns this todo
      allow read, write: if request.auth.uid == resource.data.userId;
      
      // Allow create if the authenticated user is the owner
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    
    // Deny all other access by default
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
