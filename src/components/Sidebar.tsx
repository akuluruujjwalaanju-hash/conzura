import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Contact,
  TrendingUp,
  CheckCircle,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Zap,
} from 'lucide-react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
  { icon: <Zap size={20} />, label: 'Leads', path: '/leads' },
  { icon: <Contact size={20} />, label: 'Customers', path: '/customers' },
  { icon: <TrendingUp size={20} />, label: 'Sales Pipeline', path: '/pipeline' },
  { icon: <CheckCircle size={20} />, label: 'Tasks', path: '/tasks' },
  { icon: <BarChart3 size={20} />, label: 'Reports', path: '/reports' },
  { icon: <Bell size={20} />, label: 'Notifications', path: '/notifications' },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { signOut, profile } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-blue-600 text-white p-2 rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-600 to-blue-800 dark:from-slate-800 dark:to-slate-900 text-white shadow-xl transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-blue-700 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white dark:bg-slate-300 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 dark:text-slate-800 font-bold text-lg">C</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">Conzura</h1>
              <p className="text-xs text-blue-200 dark:text-slate-400">CRM Platform</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 px-4 space-y-2 flex-1">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                location.pathname === item.path
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-white font-semibold'
                  : 'text-blue-100 dark:text-slate-300 hover:bg-blue-700 dark:hover:bg-slate-700'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-blue-700 dark:border-slate-700 bg-blue-700 dark:bg-slate-800 p-4">
          <div className="mb-4 pb-4 border-b border-blue-600 dark:border-slate-700">
            <p className="text-sm font-semibold text-blue-100 dark:text-slate-300">
              {profile?.full_name}
            </p>
            <p className="text-xs text-blue-200 dark:text-slate-400">{profile?.role}</p>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => handleNavClick('/settings')}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-blue-100 dark:text-slate-300 hover:bg-blue-600 dark:hover:bg-slate-700 transition text-sm"
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-200 hover:bg-red-600 dark:hover:bg-red-900 transition text-sm"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
