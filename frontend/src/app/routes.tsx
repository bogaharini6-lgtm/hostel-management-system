import { createBrowserRouter } from 'react-router-dom';
import { Home } from './components/Home';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { DashboardLayout } from './components/DashboardLayout';
import { Dashboard } from './components/pages/Dashboard';
import { Complaints } from './components/pages/Complaints';
import { Fees } from './components/pages/Fees';
import { RoomView } from './components/pages/RoomView';
import { GatePass } from './components/pages/GatePass';
import { Mess } from './components/pages/Mess';
import { Laundry } from './components/pages/Laundry';
import { Notices } from './components/pages/Notices';
import { Visitors } from './components/pages/Visitors';
import { RoommateMatch } from './components/pages/RoommateMatch';
import { IoT } from './components/pages/IoT';
import { ProtectedRoute } from './components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/register',
    element: <Register />
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '', element: <Dashboard /> },
      { path: 'complaints', element: <Complaints /> },
      { path: 'fees', element: <Fees /> },
      { path: 'room-view', element: <RoomView /> },
      { path: 'gate-pass', element: <GatePass /> },
      { path: 'mess', element: <Mess /> },
      { path: 'laundry', element: <Laundry /> },
      { path: 'notices', element: <Notices /> },
      { path: 'visitors', element: <Visitors /> },
      { path: 'roommate-match', element: <RoommateMatch /> },
      { path: 'iot', element: <IoT /> }
    ]
  }
]);