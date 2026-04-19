import { ReactNode, useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  MessageSquare,
  CreditCard,
  DoorOpen,
  KeyRound,
  UtensilsCrossed,
  Shirt,
  Bell,
  Users,
  Heart,
  Cpu,
  LogOut,
  Menu,
  X,
  User,
  ChevronRight
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: MessageSquare, label: 'Complaints', path: '/dashboard/complaints' },
  { icon: CreditCard, label: 'Fees', path: '/dashboard/fees' },
  { icon: DoorOpen, label: 'Room View 360°', path: '/dashboard/room-view' },
  { icon: KeyRound, label: 'Gate Pass', path: '/dashboard/gate-pass' },
  { icon: UtensilsCrossed, label: 'Mess', path: '/dashboard/mess' },
  { icon: Shirt, label: 'Laundry', path: '/dashboard/laundry' },
  { icon: Bell, label: 'Notice Board', path: '/dashboard/notices' },
  { icon: Users, label: 'Visitors', path: '/dashboard/visitors' },
  { icon: Heart, label: 'Roommate Match', path: '/dashboard/roommate-match' },
  { icon: Cpu, label: 'IoT Dashboard', path: '/dashboard/iot' }
];

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass-card rounded-lg glow-cyan"
      >
        {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {(isSidebarOpen || window.innerWidth >= 1024) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed lg:sticky top-0 left-0 h-screen w-72 glass border-r border-border overflow-y-auto z-40 flex flex-col"
          >
            {/* Logo */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d9ff] to-[#a855f7] flex items-center justify-center glow-cyan">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    <Cpu className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
                <div>
                  <h1 className="font-bold text-lg bg-gradient-to-r from-[#00d9ff] to-[#a855f7] bg-clip-text text-transparent">
                    Nexus Hostels
                  </h1>
                  <p className="text-xs text-muted-foreground">Smart Living</p>
                </div>
              </div>
            </div>

            {/* User Info */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00d9ff] to-[#a855f7] p-0.5">
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-full h-full rounded-full bg-background"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{user?.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                  {user?.roomNumber && (
                    <p className="text-xs text-primary">Room {user.roomNumber}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      navigate(item.path);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                      active
                        ? 'bg-primary/10 text-primary border border-primary/20 glow-cyan'
                        : 'hover:bg-accent/50 text-foreground'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'}`} />
                    <span className="flex-1 text-left text-sm">{item.label}</span>
                    {active && <ChevronRight className="w-4 h-4 text-primary" />}
                  </button>
                );
              })}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-border">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-all group"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-4 lg:p-8">
          <Outlet />
        </div>
      </main>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}
    </div>
  );
}
