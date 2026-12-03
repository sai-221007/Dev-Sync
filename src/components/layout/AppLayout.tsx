import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AppNavbar from './AppNavbar';
import AppSidebar from './AppSidebar';
import GlobalSearchModal from '../common/GlobalSearchModal';
import NewProjectModal from '../common/NewProjectModal';

export const AppLayout: React.FC = () => {
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080D1B] text-[#F4F7FF] flex flex-col relative selection:bg-[#39D9FF]/30 selection:text-[#39D9FF]">
      {/* ThreeUI / CGTrader 3D Geometric Atmospheric Background */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-20 scale-105 pointer-events-none transition-all duration-1000"
        style={{ backgroundImage: `url('/assets/threeui_3d_bg.jpg')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#080D1B]/80 via-[#080D1B]/90 to-[#080D1B] pointer-events-none" />
      <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="fixed -top-40 -right-40 w-96 h-96 rounded-full bg-[#39D9FF]/15 blur-[140px] pointer-events-none" />
      <div className="fixed top-1/2 -left-40 w-96 h-96 rounded-full bg-[#5575FF]/15 blur-[140px] pointer-events-none" />



      {/* Top Navbar */}
      <AppNavbar />

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden relative">
        <AppSidebar onOpenNewProjectModal={() => setIsNewProjectModalOpen(true)} />

        <main className="flex-1 overflow-y-auto min-h-[calc(100vh-3.5rem)] relative p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {/* Universal Modals */}
      <GlobalSearchModal />
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
      />
    </div>
  );
};
export default AppLayout;
