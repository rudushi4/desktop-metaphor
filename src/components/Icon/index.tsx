import React from 'react';

interface IconProps {
  icon: string;
  label: string;
  onDoubleClick: () => void;
}

const Icon = ({ icon, label, onDoubleClick }: IconProps) => {
  return (
    <div
      className="flex flex-col items-center justify-center w-24 h-24 text-center cursor-pointer"
      onDoubleClick={onDoubleClick}
    >
      <div className="text-4xl">{icon}</div>
      <div className="mt-2 text-sm truncate">{label}</div>
    </div>
  );
};

export default Icon;
