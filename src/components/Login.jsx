import React, { useState } from 'react';
import Header from './Header';

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);

  const toggleSignIn = (e) => {
    e.preventDefault(); // prevent link reload
    setIsSignInForm(!isSignInForm);
  };

  return (
    <div className="relative h-screen w-full">
      {/* Background image */}
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/d482944d-eab4-4a64-89c9-a07a508a6e42/web/IN-en-20250929-TRIFECTA-perspective_4cf0c8a1-bd35-4d72-a49f-165021531dde_large.jpg"
        alt="background"
      />

      {/* Black overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Header */}
      <div className="relative z-10">
        <Header />
      </div>

      {/* Login / Signup Form */}
      <div className="relative z-10 flex justify-center items-center h-full px-4">
        <form className="bg-black/55 p-8 rounded-md max-w-md w-full">
          <h2 className="text-3xl font-bold mb-6 text-white">
            {isSignInForm ? 'Sign In' : 'Sign Up'}
          </h2>

          {/* Email Input */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Name Input */}

          {!isSignInForm && <div className="mb-4">
            <input
              type="name"
              placeholder="Name"
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
            />
          </div>}

          {/* Password Input */}
          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-md bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Sign In / Up Button */}
          <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition duration-200">
            {isSignInForm ? 'Sign In' : 'Sign Up'}
          </button>

          {/* Toggle Text */}
          <p className="text-gray-400 mt-5 text-center">
            {isSignInForm
              ? "New to Netflix? "
              : "Already registered? "}
            <button
              onClick={toggleSignIn}
              className="text-red-500 hover:underline font-medium ml-1"
            >
              {isSignInForm ? 'Sign Up Now' : 'Sign In Now'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
