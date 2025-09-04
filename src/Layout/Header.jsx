import React from 'react';

const Header = ({ user, onLogin, onRegister, onLogout, onUpload }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md px-8 py-4 z-50 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-indigo-500">📚 EduFriend</h1>

      {/* If user is not logged in */}
      {!user ? (
        <div className="flex gap-3">
          <button
            className="btn-outline px-5 py-2 rounded-full border-2 border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white transition"
            onClick={onLogin}
          >
            Login
          </button>
          <button
            className="btn-primary px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg transition"
            onClick={onRegister}
          >
            Register
          </button>
        </div>
      ) : (
        <div className="flex gap-3 items-center">
          <span className="text-gray-700 font-medium">Welcome, {user.name || 'User'}!</span>
          <button
            className="btn-primary px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg transition"
            onClick={onUpload}
          >
            Upload Notes
          </button>
          <button
            className="btn-outline px-5 py-2 rounded-full border-2 border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white transition"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
