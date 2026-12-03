import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Home, { Home as HomePage } from '@/pages/Home';

export function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-[#F9F7F6] text-[#3E3E3E] antialiased">
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: {
              fontFamily: 'Playfair Display, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
              borderRadius: 16,
            },
          }}
        />
        <main className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;