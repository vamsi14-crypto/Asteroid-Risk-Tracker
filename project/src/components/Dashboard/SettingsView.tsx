import { useState } from 'react';
import { Bell, Shield, User, Save } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function SettingsView() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(user?.preferences?.notifications ?? true);
  const [alertThreshold, setAlertThreshold] = useState(user?.preferences?.alertThreshold ?? 'medium');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleSave = () => {
    setIsSaving(true);
    setSaveMessage('');

    setTimeout(() => {
      const storedUser = localStorage.getItem('asteroid_tracker_user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        userData.preferences = {
          notifications,
          alertThreshold
        };
        localStorage.setItem('asteroid_tracker_user', JSON.stringify(userData));

        const users = JSON.parse(localStorage.getItem('asteroid_tracker_users') || '[]');
        const userIndex = users.findIndex((u: any) => u.id === userData.id);
        if (userIndex !== -1) {
          users[userIndex].preferences = userData.preferences;
          localStorage.setItem('asteroid_tracker_users', JSON.stringify(users));
        }
      }

      setSaveMessage('Settings saved successfully!');
      setIsSaving(false);

      setTimeout(() => setSaveMessage(''), 3000);
    }, 1000);
  };

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>

      <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-cyan-500/10">
          <div className="p-3 bg-cyan-500/10 rounded-lg">
            <User className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Profile Information</h2>
            <p className="text-sm text-gray-400">Your account details</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
            <input
              type="text"
              value={user?.username || ''}
              disabled
              className="w-full px-4 py-3 bg-[#0D0D2B] border border-cyan-500/20 rounded-lg text-gray-400 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-4 py-3 bg-[#0D0D2B] border border-cyan-500/20 rounded-lg text-gray-400 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
            <input
              type="text"
              value={user?.fullName || ''}
              disabled
              className="w-full px-4 py-3 bg-[#0D0D2B] border border-cyan-500/20 rounded-lg text-gray-400 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Member Since</label>
            <input
              type="text"
              value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              disabled
              className="w-full px-4 py-3 bg-[#0D0D2B] border border-cyan-500/20 rounded-lg text-gray-400 cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-cyan-500/10">
          <div className="p-3 bg-cyan-500/10 rounded-lg">
            <Bell className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Notification Settings</h2>
            <p className="text-sm text-gray-400">Configure your alert preferences</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#0D0D2B] rounded-lg">
            <div>
              <h3 className="font-semibold text-white mb-1">Enable Notifications</h3>
              <p className="text-sm text-gray-400">Receive alerts about asteroid threats</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative w-14 h-7 rounded-full transition-all ${
                notifications ? 'bg-cyan-500' : 'bg-gray-600'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications ? 'translate-x-7' : ''
                }`}
              />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-3">Alert Threshold</label>
            <div className="grid grid-cols-3 gap-3">
              {(['low', 'medium', 'high'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setAlertThreshold(level)}
                  className={`px-4 py-3 rounded-lg font-semibold capitalize transition-all ${
                    alertThreshold === level
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : 'bg-[#0D0D2B] text-gray-400 hover:bg-[#1A1A3A]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Only receive alerts for asteroids with {alertThreshold} or higher risk levels
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#1A1A3A] border border-cyan-500/20 rounded-xl p-6 space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-cyan-500/10">
          <div className="p-3 bg-cyan-500/10 rounded-lg">
            <Shield className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Security</h2>
            <p className="text-sm text-gray-400">Manage your account security</p>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full px-4 py-3 bg-[#0D0D2B] text-gray-300 rounded-lg hover:bg-[#252545] transition-all text-left">
            Change Password
          </button>
          <button className="w-full px-4 py-3 bg-[#0D0D2B] text-gray-300 rounded-lg hover:bg-[#252545] transition-all text-left">
            Two-Factor Authentication
          </button>
          <button className="w-full px-4 py-3 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-all text-left">
            Delete Account
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-green-400">
          {saveMessage}
        </div>
      )}

      <button
        onClick={handleSave}
        disabled={isSaving}
        className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Save className="w-5 h-5" />
        {isSaving ? 'Saving...' : 'Save Settings'}
      </button>
    </div>
  );
}
