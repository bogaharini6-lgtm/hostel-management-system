import { useState } from 'react';
import { motion } from 'framer-motion';
import { KeyRound, Plus, QrCode, Clock, CheckCircle, X } from 'lucide-react';
import { mockGatePasses } from '../../services/mockData';
import { GatePass as GatePassType } from '../../types';
import { toast } from 'sonner';

export function GatePass() {
  const [passes, setPasses] = useState<GatePassType[]>(mockGatePasses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPass, setNewPass] = useState({
    outTime: '',
    expectedReturnTime: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pass: GatePassType = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: '1',
      studentName: 'Harini Boga',
      ...newPass,
      status: 'active',
      
      qrCode: 'QR-' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };

    setPasses([pass, ...passes]);
    setNewPass({ outTime: '', expectedReturnTime: '', reason: '' });
    setIsModalOpen(false);
    toast.success('Gate pass created successfully!');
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
            <KeyRound className="w-8 h-8 text-primary" />
            Digital Gate Pass
          </h1>
          <p className="text-muted-foreground mt-1">Generate and manage exit passes</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg flex items-center gap-2 hover:opacity-90 transition-all glow-cyan"
        >
          <Plus className="w-5 h-5" />
          New Pass
        </button>
      </motion.div>

      <div className="grid gap-4">
        {passes.map((pass, index) => (
          <motion.div
            key={pass.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 rounded-xl"
          >
            <div className="flex flex-col md:flex-row gap-6">
              {/* QR Code */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 glass rounded-xl flex items-center justify-center bg-white/10 border-2 border-primary/30">
                  <QrCode className="w-24 h-24 text-primary" />
                </div>
                <p className="text-xs text-center mt-2 text-muted-foreground font-mono">{pass.qrCode}</p>
              </div>

              {/* Details */}
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{pass.studentName}</h3>
                    <p className="text-sm text-muted-foreground">{pass.reason}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    pass.status === 'active'
                      ? 'bg-green-500/20 text-green-500'
                      : pass.status === 'completed'
                      ? 'bg-blue-500/20 text-blue-500'
                      : 'bg-red-500/20 text-red-500'
                  }`}>
                    {pass.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Out Time</p>
                      <p className="font-medium">{new Date(pass.outTime).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Expected Return</p>
                      <p className="font-medium">{new Date(pass.expectedReturnTime).toLocaleString()}</p>
                    </div>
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
            className="glass-card p-6 rounded-2xl max-w-md w-full"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Request Gate Pass</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-accent rounded-lg transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Out Time</label>
                <input
                  type="datetime-local"
                  value={newPass.outTime}
                  onChange={(e) => setNewPass({ ...newPass, outTime: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Expected Return Time</label>
                <input
                  type="datetime-local"
                  value={newPass.expectedReturnTime}
                  onChange={(e) => setNewPass({ ...newPass, expectedReturnTime: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Reason</label>
                <textarea
                  value={newPass.reason}
                  onChange={(e) => setNewPass({ ...newPass, reason: e.target.value })}
                  className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-24"
                  placeholder="Purpose of exit"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg hover:opacity-90 transition-all glow-cyan"
              >
                Generate Pass
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
