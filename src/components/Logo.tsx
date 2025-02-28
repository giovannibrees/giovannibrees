
import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="8" fill="#8B5CF6" />
        <path 
          d="M12 12H20C22.2091 12 24 13.7909 24 16V16C24 18.2091 22.2091 20 20 20H12V12Z" 
          fill="white" 
        />
        <path 
          d="M12 20H18C20.2091 20 22 21.7909 22 24V24C22 26.2091 20.2091 28 18 28H12V20Z" 
          fill="white" 
          fillOpacity="0.8" 
        />
        <path 
          d="M28 12V28" 
          stroke="white" 
          strokeWidth="4" 
          strokeLinecap="round" 
        />
      </svg>
      <span className="ml-2 text-xl font-semibold text-white">Giovanni Brees</span>
    </div>
  );
};

export default Logo;
