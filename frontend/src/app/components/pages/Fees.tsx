import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle, Clock, XCircle, Download } from 'lucide-react';
import { mockFees } from '../../services/mockData';
import { FeeRecord } from '../../types';
import { toast } from 'sonner';

export function Fees() {
  const [fees, setFees] = useState<FeeRecord[]>(mockFees);

  const handlePayment = (feeId: string) => {
    setFees(fees.map(fee =>
      fee.id === feeId
        ? { ...fee, status: 'paid', paidDate: new Date().toISOString().split('T')[0] }
        : fee
    ));
    toast.success('Payment successful! Receipt sent to your email.');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'overdue':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const totalPending = fees
    .filter(f => f.status !== 'paid')
    .reduce((sum, f) => sum + f.amount, 0);

  const totalPaid = fees
    .filter(f => f.status === 'paid')
    .reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <CreditCard className="w-8 h-8 text-primary" />
          Fee Management
        </h1>
        <p className="text-muted-foreground mt-1">View and pay your hostel fees</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 rounded-xl border-l-4 border-yellow-500"
        >
          <p className="text-muted-foreground mb-2">Total Pending</p>
          <p className="text-3xl font-bold text-yellow-500">₹{totalPending.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 rounded-xl border-l-4 border-green-500"
        >
          <p className="text-muted-foreground mb-2">Total Paid</p>
          <p className="text-3xl font-bold text-green-500">₹{totalPaid.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 rounded-xl border-l-4 border-primary"
        >
          <p className="text-muted-foreground mb-2">Total Fees</p>
          <p className="text-3xl font-bold text-primary">₹{(totalPending + totalPaid).toLocaleString()}</p>
        </motion.div>
      </div>

      {/* Fee Records */}
      <div className="space-y-4">
        {fees.map((fee, index) => (
          <motion.div
            key={fee.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 rounded-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold capitalize">{fee.type} Fee</h3>
                  {getStatusIcon(fee.status)}
                </div>
                <p className="text-muted-foreground">{fee.month}</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">₹{fee.amount.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">
                  Due: {new Date(fee.dueDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-border">
              {fee.status === 'paid' ? (
                <>
                  <span className="px-4 py-2 bg-green-500/20 text-green-500 rounded-lg text-sm flex-1 text-center">
                    Paid on {fee.paidDate ? new Date(fee.paidDate).toLocaleDateString() : 'N/A'}
                  </span>
                  <button className="px-4 py-2 bg-accent hover:bg-accent/80 rounded-lg text-sm flex items-center gap-2 transition-all">
                    <Download className="w-4 h-4" />
                    Receipt
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handlePayment(fee.id)}
                  className="flex-1 py-3 bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white rounded-lg hover:opacity-90 transition-all glow-cyan"
                >
                  Pay Now
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
