import React from 'react';

const Desktop = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative w-screen h-screen bg-gray-200 overflow-hidden">
      {children}
    </div>
  );
};

export default Desktop;
