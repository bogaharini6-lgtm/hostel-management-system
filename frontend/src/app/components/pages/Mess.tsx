import { useState } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Star, Coffee, Sun, Moon, ThumbsUp, ThumbsDown } from 'lucide-react';
import { mockMessMenu } from '../../services/mockData';
import { toast } from 'sonner';

export function Mess() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [ratings, setRatings] = useState<{ [key: string]: number }>({});
  const [optedOut, setOptedOut] = useState<{ [key: string]: boolean }>({});

  const dayMenu = mockMessMenu.find(m => m.day === selectedDay);

  const handleRating = (meal: string, rating: number) => {
    setRatings({ ...ratings, [meal]: rating });
    toast.success(`Rated ${meal} ${rating} stars`);
  };

  const handleOptOut = (meal: string) => {
    setOptedOut({ ...optedOut, [meal]: !optedOut[meal] });
    toast.success(optedOut[meal] ? `Opted in for ${meal}` : `Opted out of ${meal}`);
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const meals = [
    { name: 'breakfast', icon: Coffee, color: 'from-yellow-500 to-orange-500', label: 'Breakfast' },
    { name: 'lunch', icon: Sun, color: 'from-orange-500 to-red-500', label: 'Lunch' },
    { name: 'dinner', icon: Moon, color: 'from-purple-500 to-blue-500', label: 'Dinner' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <UtensilsCrossed className="w-8 h-8 text-primary" />
          Smart Mess System
        </h1>
        <p className="text-muted-foreground mt-1">View menu, opt-out, and rate meals</p>
      </motion.div>

      {/* Day Selector */}
      <div className="glass-card p-4 rounded-xl">
        <div className="flex gap-2 overflow-x-auto">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                selectedDay === day
                  ? 'bg-gradient-to-r from-[#00d9ff] to-[#a855f7] text-white glow-cyan'
                  : 'bg-accent hover:bg-accent/80'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dayMenu && meals.map((meal, index) => {
          const Icon = meal.icon;
          const items = dayMenu[meal.name as keyof typeof dayMenu] as string[];
          const mealKey = `${selectedDay}-${meal.name}`;
          const rating = ratings[mealKey] || 0;
          const isOptedOut = optedOut[mealKey] || false;

          return (
            <motion.div
              key={meal.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              {/* Header */}
              <div className={`bg-gradient-to-br ${meal.color} p-6 text-white`}>
                <Icon className="w-8 h-8 mb-2" />
                <h3 className="text-2xl font-bold">{meal.label}</h3>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Menu Items */}
                <div className="space-y-2">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className={isOptedOut ? 'line-through text-muted-foreground' : ''}>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Rating */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Rate this meal</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRating(mealKey, star)}
                        className="transition-all hover:scale-110"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating
                              ? 'fill-yellow-500 text-yellow-500'
                              : 'text-muted-foreground'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Opt Out */}
                <button
                  onClick={() => handleOptOut(mealKey)}
                  className={`w-full py-2 rounded-lg transition-all flex items-center justify-center gap-2 ${
                    isOptedOut
                      ? 'bg-green-500/20 text-green-500 hover:bg-green-500/30'
                      : 'bg-red-500/20 text-red-500 hover:bg-red-500/30'
                  }`}
                >
                  {isOptedOut ? (
                    <>
                      <ThumbsUp className="w-4 h-4" />
                      Opt In
                    </>
                  ) : (
                    <>
                      <ThumbsDown className="w-4 h-4" />
                      Opt Out
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <p className="text-4xl font-bold text-primary mb-2">4.2</p>
          <p className="text-sm text-muted-foreground">Average Rating</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <p className="text-4xl font-bold text-green-500 mb-2">156</p>
          <p className="text-sm text-muted-foreground">Students Opted In</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <p className="text-4xl font-bold text-red-500 mb-2">12</p>
          <p className="text-sm text-muted-foreground">Students Opted Out</p>
        </motion.div>
      </div>
    </div>
  );
}
