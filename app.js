import React, { useState, useEffect } from 'react';

export default function App() {
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => prev + 0.05);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  const x1 = Math.sin(position) * 60;
  const x2 = Math.sin(position + Math.PI) * 60;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center overflow-hidden">
      {/* Effektni beruvchi filtr (SVG orqali) */}
      <svg className="hidden">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className="relative flex items-center justify-center" style={{ filter: 'url(#goo)' }}>
        {/* Asosiy markaziy shar */}
        <div className="w-20 h-20 bg-indigo-600