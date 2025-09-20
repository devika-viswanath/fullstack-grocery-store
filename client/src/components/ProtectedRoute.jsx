import React from 'react';
import { useAppContext } from '../context/AppContext';

const ProtectedRoute = ({ children, requiredAuth = 'user' }) => {
  const { user, isSeller, token } = useAppContext();

  if (requiredAuth === 'user' && (!user || !token)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Authentication Required</h2>
          <p className="text-gray-600 mb-6">Please log in to view your orders.</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  if (requiredAuth === 'seller' && !isSeller) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Admin Access Required</h2>
          <p className="text-gray-600 mb-6">Please log in as an admin to access this page.</p>
          <button 
            onClick={() => window.location.href = '/seller'}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Admin Login
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
