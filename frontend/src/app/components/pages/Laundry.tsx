import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shirt, Calendar, Clock, CheckCircle } from 'lucide-react';
import { mockLaundrySlots } from '../../services/mockData';
import { LaundrySlot } from '../../types';
import { toast } from 'sonner';

export function Laundry() {
  const [slots, setSlots] = useState<LaundrySlot[]>(mockLaundrySlots);
  const [selectedDate, setSelectedDate] = useState(slots[0]?.date || '');

  const handleBooking = (slot: LaundrySlot) => {
    if (!slot.available) {
      toast.error('This slot is already booked');
      return;
    }

    setSlots(slots.map(s =>
      s.id === slot.id
        ? { ...s, available: false, bookedBy: 'John Doe' }
        : s
    ));

    toast.success(`Slot booked for ${slot.date} at ${slot.time}`);
  };

  const uniqueDates = Array.from(new Set(slots.map(s => s.date)));
  const filteredSlots = slots.filter(s => s.date === selectedDate);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Shirt className="w-8 h-8 text-primary" />
          Laundry Booking
        </h1>
        <p className="text-muted-foreground mt-1">Book your laundry slots</p>
      </motion.div>

      {/* Date Selector */}
      <div className="glass-card p-4 rounded-xl">
        <div className="flex gap-2 overflow-x-auto">
          {uniqueDates.map((date) => (
            <button
              key={date}
              onClick={() => setSelectedDate(date)}
              className={`px-6 py-3 rounded-lg whitespace-nowrap transition-all flex flex-col items-center gap-1 min-w-32 ${
                selectedDate === date
                  ? 'bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white glow-cyan'
                  : 'bg-accent hover:bg-accent/80'
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span className="font-bold">{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              <span className="text-xs opacity-80">{new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time Slots */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSlots.map((slot, index) => (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className={`glass-card p-6 rounded-xl border-2 transition-all ${
              slot.available
                ? 'border-green-500/30 hover:border-green-500/50 cursor-pointer'
                : 'border-red-500/30 opacity-60'
            }`}
            onClick={() => handleBooking(slot)}
          >
            <div className="flex items-center justify-between mb-4">
              <Clock className={`w-8 h-8 ${slot.available ? 'text-green-500' : 'text-red-500'}`} />
              {slot.available ? (
                <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs">
                  Available
                </span>
              ) : (
                <span className="px-3 py-1 bg-red-500/20 text-red-500 rounded-full text-xs">
                  Booked
                </span>
              )}
            </div>

            <p className="text-2xl font-bold mb-2">{slot.time}</p>

            {!slot.available && slot.bookedBy && (
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
                <CheckCircle className="w-4 h-4 text-primary" />
                <p className="text-sm text-muted-foreground">Booked by {slot.bookedBy}</p>
              </div>
            )}

            {slot.available && (
              <button
                className="w-full mt-3 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:opacity-90 transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  handleBooking(slot);
                }}
              >
                Book Now
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Booking Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <p className="text-4xl font-bold text-green-500 mb-2">
            {filteredSlots.filter(s => s.available).length}
          </p>
          <p className="text-sm text-muted-foreground">Available Slots</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <p className="text-4xl font-bold text-red-500 mb-2">
            {filteredSlots.filter(s => !s.available).length}
          </p>
          <p className="text-sm text-muted-foreground">Booked Slots</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <p className="text-4xl font-bold text-primary mb-2">
            {filteredSlots.filter(s => s.bookedBy === 'John DoeS').length}
          </p>
          <p className="text-sm text-muted-foreground">Your Bookings</p>
        </motion.div>
      </div>
    </div>
  );
}
