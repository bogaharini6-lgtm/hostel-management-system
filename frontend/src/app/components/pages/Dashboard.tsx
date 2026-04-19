import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  Home,
  Bell,
  Calendar
} from 'lucide-react';
import { mockComplaints, mockFees, mockNotices } from '../../services/mockData';

export function Dashboard() {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Room',
      value: user?.roomNumber || 'N/A',
      icon: Home,
      color: 'from-[#00d9ff] to-[#0099cc]',
      glow: 'glow-cyan'
    },
    {
      label: 'Pending Fees',
      value: '₹4,000',
      icon: DollarSign,
      color: 'from-[#f59e0b] to-[#d97706]',
      glow: ''
    },
    {
      label: 'Active Complaints',
      value: mockComplaints.filter(c => c.status !== 'resolved').length,
      icon: AlertCircle,
      color: 'from-[#ef4444] to-[#dc2626]',
      glow: ''
    },
    {
      label: 'Resolved Issues',
      value: mockComplaints.filter(c => c.status === 'resolved').length,
      icon: CheckCircle,
      color: 'from-[#10b981] to-[#059669]',
      glow: ''
    }
  ];

  const recentActivity = [
    {
      title: 'Fee Payment Due',
      description: 'Mess fee of ₹3,500 due by April 5th',
      time: '2 hours ago',
      icon: DollarSign,
      color: 'text-yellow-500'
    },
    {
      title: 'Complaint Updated',
      description: 'AC maintenance is in progress',
      time: '5 hours ago',
      icon: AlertCircle,
      color: 'text-blue-500'
    },
    {
      title: 'New Notice',
      description: 'Water supply interruption on April 5th',
      time: '1 day ago',
      icon: Bell,
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, <span className="bg-gradient-to-r from-[#00d9ff] to-[#a855f7] bg-clip-text text-transparent">{user?.name?.split(' ')[0]}</span>
        </h1>
        <p className="text-muted-foreground">Here's what's happening in your hostel today</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-6 rounded-xl ${stat.glow}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 rounded-xl"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex gap-4 p-4 bg-accent/30 rounded-lg hover:bg-accent/50 transition-all">
                  <div className={`w-10 h-10 rounded-full bg-background flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium mb-1">{activity.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Latest Notices */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 rounded-xl"
        >
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Latest Notices
          </h2>
          <div className="space-y-4">
            {mockNotices.map((notice) => (
              <div
                key={notice.id}
                className="p-4 bg-accent/30 rounded-lg hover:bg-accent/50 transition-all border-l-4 border-primary"
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium">{notice.title}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    notice.priority === 'high'
                      ? 'bg-red-500/20 text-red-500'
                      : notice.priority === 'medium'
                      ? 'bg-yellow-500/20 text-yellow-500'
                      : 'bg-green-500/20 text-green-500'
                  }`}>
                    {notice.priority}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{notice.content}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {new Date(notice.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 rounded-xl"
      >
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Raise Complaint', color: 'from-red-500 to-red-600' },
            { label: 'Pay Fees', color: 'from-green-500 to-green-600' },
            { label: 'Book Laundry', color: 'from-blue-500 to-blue-600' },
            { label: 'Request Gate Pass', color: 'from-purple-500 to-purple-600' }
          ].map((action) => (
            <button
              key={action.label}
              className={`p-4 rounded-xl bg-gradient-to-br ${action.color} text-white hover:opacity-90 transition-all transform hover:scale-105`}
            >
              <p className="text-sm font-medium">{action.label}</p>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
