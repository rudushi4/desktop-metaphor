import React from 'react';
import Draggable from 'react-draggable';

interface WindowProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const Window = ({ title, onClose, children }: WindowProps) => {
  return (
    <Draggable handle=".handle">
      <div className="absolute top-1/4 left-1/4 w-96 h-64 bg-white rounded-lg shadow-lg flex flex-col">
        <div className="handle bg-gray-200 p-2 rounded-t-lg cursor-move flex justify-between items-center">
          <div className="font-bold">{title}</div>
          <button onClick={onClose} className="w-6 h-6 bg-red-500 rounded-full text-white flex items-center justify-center">
            X
          </button>
        </div>
        <div className="p-4 flex-grow overflow-auto">{children}</div>
      </div>
    </Draggable>
  );
};

export default Window;
