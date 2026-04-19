// Type definitions for Nexus Hostels

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  roomNumber?: string;
  phone?: string;
  avatar?: string;
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  capacity: number;
  occupied: number;
  type: 'single' | 'double' | 'triple';
  students: string[];
  amenities: string[];
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'pending' | 'in-progress' | 'resolved';
  createdAt: string;
  updatedAt: string;
  studentId: string;
  studentName: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  month: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  type: 'rent' | 'mess' | 'maintenance' | 'other';
}

export interface GatePass {
  id: string;
  studentId: string;
  studentName: string;
  outTime: string;
  expectedReturnTime: string;
  actualReturnTime?: string;
  reason: string;
  status: 'active' | 'completed' | 'expired';
  qrCode: string;
}

export interface MessMenu {
  day: string;
  breakfast: string[];
  lunch: string[];
  dinner: string[];
}

export interface LaundrySlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
  bookedBy?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  priority: 'low' | 'medium' | 'high';
  author: string;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdAt: string;
  endsAt: string;
  totalVotes: number;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Visitor {
  id: string;
  name: string;
  phone: string;
  visitingStudent: string;
  visitDate: string;
  visitTime: string;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected';
  qrCode?: string;
}

export interface IoTData {
  temperature: number;
  humidity: number;
  powerUsage: number;
  waterUsage: number;
  occupancy: number;
}
