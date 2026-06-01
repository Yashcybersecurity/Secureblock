import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          AnonReviewBAC
        </Link>
        
        <div className="flex space-x-6">
          <Link to="/author" className="hover:text-gray-300">
            Author
          </Link>
          <Link to="/reviewer" className="hover:text-gray-300">
            Reviewer
          </Link>
          <Link to="/editor" className="hover:text-gray-300">
            Editor
          </Link>
          <Link to="/audit" className="hover:text-gray-300">
            Audit
          </Link>
          <button className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
