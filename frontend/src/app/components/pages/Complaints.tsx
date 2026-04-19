import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Plus, X, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { mockComplaints } from '../../services/mockData';
import { Complaint } from '../../types';
import { toast } from 'sonner';

export function Complaints() {
  const [complaints, setComplaints] = useState<Complaint[]>(mockComplaints);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newComplaint, setNewComplaint] = useState({
    title: '',
    description: '',
    category: 'Maintenance'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const complaint: Complaint = {
      id: Math.random().toString(36).substr(2, 9),
      ...newComplaint,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      studentId: '1',
      studentName: 'John Doe'
    };

    setComplaints([complaint, ...complaints]);
    setNewComplaint({ title: '', description: '', category: 'Maintenance' });
    setIsModalOpen(false);
    toast.success('Complaint registered successfully!');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'in-progress':
        return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      default:
        return 'bg-red-500/20 text-red-500 border-red-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-primary" />
            Complaints
          </h1>
          <p className="text-muted-foreground mt-1">Track and manage your complaints</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg flex items-center gap-2 hover:opacity-90 transition-all glow-cyan"
        >
          <Plus className="w-5 h-5" />
          New Complaint
        </button>
      </motion.div>

      <div className="grid gap-4">
        {complaints.map((complaint, index) => (
          <motion.div
            key={complaint.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 rounded-xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">{complaint.title}</h3>
                <p className="text-muted-foreground mb-3">{complaint.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full border border-primary/30">
                    {complaint.category}
                  </span>
                  <span className={`px-3 py-1 text-xs rounded-full border ${getStatusColor(complaint.status)}`}>
                    {complaint.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getStatusIcon(complaint.status)}
              </div>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
              <span>Created: {new Date(complaint.createdAt).toLocaleString()}</span>
              <span>Updated: {new Date(complaint.updatedAt).toLocaleString()}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-6 rounded-2xl max-w-md w-full"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">New Complaint</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-accent rounded-lg transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Title</label>
                <input
                  type="text"
                  value={newComplaint.title}
                  onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Brief description"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Category</label>
                <select
                  value={newComplaint.category}
                  onChange={(e) => setNewComplaint({ ...newComplaint, category: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option>Maintenance</option>
                  <option>Technical</option>
                  <option>Cleanliness</option>
                  <option>Food</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2">Description</label>
                <textarea
                  value={newComplaint.description}
                  onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-32"
                  placeholder="Detailed description of the issue"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg hover:opacity-90 transition-all glow-cyan"
              >
                Submit Complaint
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
