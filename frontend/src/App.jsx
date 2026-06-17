import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
function App() {
  return (
    <div className="w-4/5 mx-auto mt-5 p-5 border border-gray-300 rounded-lg bg-gray-100 font-sans">
      <h1 className="text-center text-3xl font-bold text-gray-800">
        Welcome to My Website
      </h1>

      <p className="mt-4 text-gray-600 leading-relaxed">
        This is a sample paragraph demonstrating the use of Tailwind CSS in React.
      </p>

      <button className="mt-4 px-5 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Click Me
      </button>
    </div>
  );
}

export default App;

