
import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center w-auto">
      <img 
        src="/lovable-uploads/0d987092-86a6-4cf3-9049-078b98abee17.png" 
        alt="Giovanni Brees Logo" 
        className="h-8 w-auto mr-2 flex-shrink-0"
      />
      <span className="text-xl font-semibold text-white font-logo whitespace-nowrap">Giovanni Brees</span>
    </div>
  );
};

export default Logo;
