import { useState } from 'react';
import Sidebar from './Sidebar';
import DashboardHome from './DashboardHome';
import AsteroidsView from './AsteroidsView';
import AlertsView from './AlertsView';
import EducationView from './EducationView';
import SettingsView from './SettingsView';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome />;
      case 'asteroids':
        return <AsteroidsView />;
      case 'alerts':
        return <AlertsView />;
      case 'education':
        return <EducationView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A2A] flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 overflow-auto">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
