import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase'; // Make sure this points to your firebase.ts

// This tells TypeScript that the component expects a child element to wrap
export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This listens for Firebase to confirm if someone is logged in
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false); // Stop loading once we know their status
    });

    return () => unsubscribe(); // Cleanup the listener
  }, []);

  // Show a blank screen or a spinner while Firebase checks the user's status
  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  // If there is no user logged in, kick them back to the login page!
  if (!user) {
    return <Navigate to="/admin-login" replace />;
  }

  // If they ARE logged in, let them see the dashboard (the 'children')
  return <>{children}</>;
}