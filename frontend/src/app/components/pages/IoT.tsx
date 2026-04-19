import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Thermometer, Droplets, Zap, Users } from 'lucide-react';
import { mockIoTData } from '../../services/mockData';
import { IoTData } from '../../types';

export function IoT() {
  const [data, setData] = useState<IoTData>(mockIoTData);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setData(prev => ({
        temperature: Number((Math.max(18, Math.min(30, prev.temperature + (Math.random() - 0.5) * 2))).toFixed(1)),
        humidity: Number((Math.max(40, Math.min(90, prev.humidity + (Math.random() - 0.5) * 4))).toFixed(0)),
        powerUsage: Number((Math.max(120, Math.min(520, prev.powerUsage + (Math.random() - 0.5) * 30))).toFixed(0)),
        waterUsage: Number((Math.max(900, Math.min(1700, prev.waterUsage + (Math.random() - 0.5) * 70))).toFixed(0)),
        occupancy: Number((Math.max(40, Math.min(100, prev.occupancy + (Math.random() - 0.5) * 6))).toFixed(0))
      }));
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const metrics = [
    {
      label: 'Temperature',
      value: `${data.temperature} °C`,
      icon: Thermometer,
      detail: 'Room temperature status',
      color: 'from-[#f97316] to-[#ef4444]',
      glow: 'glow-orange'
    },
    {
      label: 'Humidity',
      value: `${data.humidity}%`,
      icon: Droplets,
      detail: 'Relative humidity in the building',
      color: 'from-[#0ea5e9] to-[#3b82f6]',
      glow: 'glow-blue'
    },
    {
      label: 'Power Usage',
      value: `${data.powerUsage} W`,
      icon: Zap,
      detail: 'Current energy consumption',
      color: 'from-[#22c55e] to-[#15803d]',
      glow: 'glow-green'
    },
    {
      label: 'Occupancy',
      value: `${data.occupancy}%`,
      icon: Users,
      detail: 'Rooms currently occupied',
      color: 'from-[#a855f7] to-[#ec4899]',
      glow: 'glow-purple'
    }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Cpu className="w-8 h-8 text-primary" />
            IoT Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">Monitor room conditions and hostel system usage in real time.</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map(item => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`glass-card p-6 rounded-3xl ${item.glow}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center`}> 
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Live</span>
              </div>
              <p className="text-4xl font-bold mb-2">{item.value}</p>
              <p className="text-sm text-muted-foreground">{item.detail}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 rounded-3xl"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold">System Status</h2>
            <p className="text-muted-foreground mt-1">Automatic updates refresh every 5 seconds.</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live sensor feed
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-border p-5">
            <p className="text-sm text-muted-foreground uppercase tracking-[0.24em] mb-3">Temperature range</p>
            <div className="flex items-center justify-between gap-4">
              <p className="text-3xl font-semibold">{data.temperature} °C</p>
              <p className="text-sm text-muted-foreground">Optimal: 20–26°C</p>
            </div>
          </div>
          <div className="rounded-3xl border border-border p-5">
            <p className="text-sm text-muted-foreground uppercase tracking-[0.24em] mb-3">Water usage</p>
            <div className="flex items-center justify-between gap-4">
              <p className="text-3xl font-semibold">{data.waterUsage} L</p>
              <p className="text-sm text-muted-foreground">Daily consumption</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
