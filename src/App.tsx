import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import SorryPage from './components/SorryPage';
import ConfirmationPage from './components/ConfirmationPage';
import FinalPage from './components/FinalPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'main' | 'sorry' | 'confirmation' | 'final'>('main');

  const handleNo = () => {
    setCurrentPage('sorry');
  };

  const handleSorryOk = () => {
    setCurrentPage('confirmation');
  };

  const handleYes = () => {
    setCurrentPage('final');
  };

  const handleConfirmYes = () => {
    setCurrentPage('final');
  };

  if (currentPage === 'sorry') {
    return <SorryPage onForgive={handleSorryOk} />;
  }

  if (currentPage === 'confirmation') {
    return <ConfirmationPage onConfirm={handleConfirmYes} />;
  }

  if (currentPage === 'final') {
    return <FinalPage />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-red-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className={`absolute text-pink-300 animate-pulse opacity-30 ${
              i % 3 === 0 ? 'w-4 h-4' : i % 3 === 1 ? 'w-6 h-6' : 'w-5 h-5'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-pink-200 relative">
        {/* Decorative Hearts */}
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-2">
            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
            <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          </div>
        </div>

        {/* Main Message */}
        <div className="mt-4 mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-rose-500 mb-6 leading-tight">
            To My Beautiful Love ❤️
          </h1>
          
          <div className="space-y-4 text-gray-700">
            <p className="text-xl font-semibold text-rose-600">
              You are the love of my life 💕
            </p>
            
            <p className="text-lg leading-relaxed">
              I'm so sorry for everything that made you sad and angry. I know I messed up, but please forgive me and give me one last chance. 
            </p>
            
            <p className="text-lg font-medium text-pink-600">
              I promise I won't mess this up again. You mean everything to me! 🌹
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-4">
          <button
            onClick={handleYes}
            className="w-full py-4 px-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold text-lg rounded-2xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl hover:from-green-500 hover:to-emerald-600 border-2 border-green-300"
          >
            Ja maf kiya diya tera last chance tujhe ✅💚
          </button>
          
          <button
            onClick={handleNo}
            className="w-full py-4 px-6 bg-gradient-to-r from-red-400 to-pink-500 text-white font-bold text-lg rounded-2xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl hover:from-red-500 hover:to-pink-600 border-2 border-red-300"
          >
            No ❌
          </button>
        </div>

        {/* Bottom Hearts */}
        <div className="flex justify-center space-x-3 mt-6 opacity-60">
          <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
          <Heart className="w-5 h-5 text-red-400 fill-red-400" />
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
        </div>
      </div>
    </div>
  );
}

export default App;