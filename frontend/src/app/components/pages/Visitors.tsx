import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, QrCode, CheckCircle, X, Clock } from 'lucide-react';
import { mockVisitors } from '../../services/mockData';
import { Visitor } from '../../types';
import { toast } from 'sonner';

export function Visitors() {
  const [visitors, setVisitors] = useState<Visitor[]>(mockVisitors);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVisitor, setNewVisitor] = useState({
    name: '',
    phone: '',
    visitDate: '',
    visitTime: '',
    purpose: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const visitor: Visitor = {
      id: Math.random().toString(36).substr(2, 9),
      ...newVisitor,
      visitingStudent: 'Harini Boga (A-201)',
      status: 'pending',
      qrCode: 'VIS-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    setVisitors([visitor, ...visitors]);
    setNewVisitor({ name: '', phone: '', visitDate: '', visitTime: '', purpose: '' });
    setIsModalOpen(false);
    toast.success('Visitor pre-registered successfully!');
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
            <Users className="w-8 h-8 text-primary" />
            Visitor Pre-registration
          </h1>
          <p className="text-muted-foreground mt-1">Register visitors in advance</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg flex items-center gap-2 hover:opacity-90 transition-all glow-cyan"
        >
          <Plus className="w-5 h-5" />
          Add Visitor
        </button>
      </motion.div>

      <div className="grid gap-4">
        {visitors.map((visitor, index) => (
          <motion.div
            key={visitor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 rounded-xl"
          >
            <div className="flex flex-col md:flex-row gap-6">
              {/* QR Code */}
              {visitor.status === 'approved' && (
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 glass rounded-xl flex items-center justify-center bg-white/10 border-2 border-primary/30">
                    <QrCode className="w-24 h-24 text-primary" />
                  </div>
                  <p className="text-xs text-center mt-2 text-muted-foreground font-mono">{visitor.qrCode}</p>
                </div>
              )}

              {/* Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{visitor.name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{visitor.phone}</p>
                    <p className="text-sm text-primary">Visiting: {visitor.visitingStudent}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    visitor.status === 'approved'
                      ? 'bg-green-500/20 text-green-500'
                      : visitor.status === 'rejected'
                      ? 'bg-red-500/20 text-red-500'
                      : 'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {visitor.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Visit Date</p>
                    <p className="font-medium">{new Date(visitor.visitDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Visit Time</p>
                    <p className="font-medium">{visitor.visitTime}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Purpose</p>
                    <p className="font-medium">{visitor.purpose}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-6 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Register Visitor</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-accent rounded-lg transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Visitor Name</label>
                <input
                  type="text"
                  value={newVisitor.name}
                  onChange={(e) => setNewVisitor({ ...newVisitor, name: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Rohan Redkar"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={newVisitor.phone}
                  onChange={(e) => setNewVisitor({ ...newVisitor, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Visit Date</label>
                <input
                  type="date"
                  value={newVisitor.visitDate}
                  onChange={(e) => setNewVisitor({ ...newVisitor, visitDate: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Visit Time</label>
                <input
                  type="time"
                  value={newVisitor.visitTime}
                  onChange={(e) => setNewVisitor({ ...newVisitor, visitTime: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Purpose of Visit</label>
                <textarea
                  value={newVisitor.purpose}
                  onChange={(e) => setNewVisitor({ ...newVisitor, purpose: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-24"
                  placeholder="Family visit, official work, etc."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg hover:opacity-90 transition-all glow-cyan"
              >
                Register Visitor
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
