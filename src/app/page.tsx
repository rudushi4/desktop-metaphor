'use client';

import React from 'react';
import Desktop from '@/components/Desktop';
import Icon from '@/components/Icon';
import Window from '@/components/Window';
import { useWindowsStore } from '@/store/windows';

const Home = () => {
  const { windows, openWindow, closeWindow } = useWindowsStore();

  const handleOpenWindow = (title: string, content: React.ReactNode) => {
    openWindow({ title, content });
  };

  return (
    <Desktop>
      <Icon
        icon="📁"
        label="My Documents"
        onDoubleClick={() => handleOpenWindow('My Documents', <p>This is the content of My Documents.</p>)}
      />
      <Icon
        icon="🎮"
        label="Games"
        onDoubleClick={() => handleOpenWindow('Games', <p>This is the content of the Games folder.</p>)}
      />

      {windows.map((window) => (
        <Window key={window.id} title={window.title} onClose={() => closeWindow(window.id)}>
          {window.content}
        </Window>
      ))}
    </Desktop>
  );
};

export default Home;
