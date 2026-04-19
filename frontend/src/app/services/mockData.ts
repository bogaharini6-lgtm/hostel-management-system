import {
  Room,
  Complaint,
  FeeRecord,
  GatePass,
  MessMenu,
  LaundrySlot,
  Notice,
  Poll,
  Visitor,
  IoTData
} from '../types';

export const mockRooms: Room[] = [
  {
    id: '1',
    number: 'A-201',
    floor: 2,
    capacity: 2,
    occupied: 2,
    type: 'double',
    students: ['John Doe', 'Mike Smith'],
    amenities: ['WiFi', 'AC', 'Attached Bathroom', 'Study Table']
  },
  {
    id: '2',
    number: 'A-202',
    floor: 2,
    capacity: 3,
    occupied: 1,
    type: 'triple',
    students: ['Alice Johnson'],
    amenities: ['WiFi', 'Fan', 'Common Bathroom', 'Study Table', 'Wardrobe']
  }
];

export const mockComplaints: Complaint[] = [
  {
    id: '1',
    title: 'AC not working',
    description: 'The air conditioner in room A-201 has stopped working',
    category: 'Maintenance',
    status: 'in-progress',
    createdAt: '2026-04-01T10:30:00',
    updatedAt: '2026-04-02T14:20:00',
    studentId: '1',
    studentName: 'John Doe'
  },
  {
    id: '2',
    title: 'WiFi connectivity issues',
    description: 'Internet connection is very slow in Block A',
    category: 'Technical',
    status: 'pending',
    createdAt: '2026-04-03T09:15:00',
    updatedAt: '2026-04-03T09:15:00',
    studentId: '1',
    studentName: 'John Doe'
  }
];

export const mockFees: FeeRecord[] = [
  {
    id: '1',
    studentId: '1',
    month: 'April 2026',
    amount: 8000,
    dueDate: '2026-04-05',
    paidDate: '2026-04-02',
    status: 'paid',
    type: 'rent'
  },
  {
    id: '2',
    studentId: '1',
    month: 'April 2026',
    amount: 3500,
    dueDate: '2026-04-05',
    status: 'pending',
    type: 'mess'
  },
  {
    id: '3',
    studentId: '1',
    month: 'April 2026',
    amount: 500,
    dueDate: '2026-04-05',
    status: 'pending',
    type: 'maintenance'
  }
];

export const mockGatePasses: GatePass[] = [
  {
    id: '1',
    studentId: '1',
    studentName: 'John Doe',
    outTime: '2026-04-03T10:00:00',
    expectedReturnTime: '2026-04-03T18:00:00',
    reason: 'Family visit',
    status: 'active',
    qrCode: 'QR-' + Math.random().toString(36).substr(2, 9).toUpperCase()
  }
];

export const mockMessMenu: MessMenu[] = [
  {
    day: 'Monday',
    breakfast: ['Poha', 'Bread & Butter', 'Tea/Coffee'],
    lunch: ['Roti', 'Rice', 'Dal', 'Paneer Curry', 'Salad'],
    dinner: ['Roti', 'Rice', 'Rajma', 'Mixed Veg', 'Curd']
  },
  {
    day: 'Tuesday',
    breakfast: ['Idli Sambar', 'Chutney', 'Tea/Coffee'],
    lunch: ['Roti', 'Rice', 'Dal', 'Chicken Curry', 'Salad'],
    dinner: ['Roti', 'Rice', 'Chole', 'Aloo Gobi', 'Raita']
  },
  {
    day: 'Wednesday',
    breakfast: ['Paratha', 'Curd', 'Pickle', 'Tea/Coffee'],
    lunch: ['Roti', 'Rice', 'Dal Makhani', 'Egg Curry', 'Salad'],
    dinner: ['Roti', 'Rice', 'Kadhi', 'Bhindi Masala', 'Papad']
  }
];

export const mockLaundrySlots: LaundrySlot[] = (() => {
  const slots: LaundrySlot[] = [];
  const times = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

  for (let i = 0; i < 3; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];

    times.forEach((time, idx) => {
      slots.push({
        id: `${dateStr}-${time}`,
        date: dateStr,
        time,
        available: Math.random() > 0.3,
        bookedBy: Math.random() > 0.7 ? 'John Doe' : undefined
      });
    });
  }

  return slots;
})();

export const mockNotices: Notice[] = [
  {
    id: '1',
    title: 'Hostel Maintenance Schedule',
    content: 'Water supply will be interrupted on 5th April from 10 AM to 2 PM',
    createdAt: '2026-04-02T09:00:00',
    priority: 'high',
    author: 'Admin'
  },
  {
    id: '2',
    title: 'New Mess Timings',
    content: 'Dinner timings changed to 7:30 PM - 9:30 PM from next week',
    createdAt: '2026-04-01T15:00:00',
    priority: 'medium',
    author: 'Mess Manager'
  }
];

export const mockPolls: Poll[] = [
  {
    id: '1',
    question: 'Which day should we have special dinner?',
    options: [
      { id: '1', text: 'Friday', votes: 45 },
      { id: '2', text: 'Saturday', votes: 72 },
      { id: '3', text: 'Sunday', votes: 38 }
    ],
    createdAt: '2026-04-01T10:00:00',
    endsAt: '2026-04-07T23:59:59',
    totalVotes: 155
  }
];

export const mockVisitors: Visitor[] = [
  {
    id: '1',
    name: 'Mr. Robert Doe',
    phone: '+91 98765 11111',
    visitingStudent: 'John Doe (A-201)',
    visitDate: '2026-04-05',
    visitTime: '14:00',
    purpose: 'Family visit',
    status: 'approved',
    qrCode: 'VIS-' + Math.random().toString(36).substr(2, 9).toUpperCase()
  }
];

export const mockIoTData: IoTData = {
  temperature: 24.5,
  humidity: 65,
  powerUsage: 342,
  waterUsage: 1250,
  occupancy: 85
};
