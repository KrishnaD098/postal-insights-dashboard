//account/src/app/page.tsx

import React from 'react';
import Api from './api';
import Sidebar from './sidebar';

export default function Home() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 p-4 overflow-y-auto">
        <Api />
      </main>
    </div>
  );
}
