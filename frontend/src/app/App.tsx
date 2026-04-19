import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'sonner';
import { router } from './routes';

export default function App() {
  return (
    <AuthProvider>
      <div className="dark">
        <RouterProvider router={router} />
        <Toaster
          position="top-right"
          toastOptions={{
            className: 'glass-card border border-border',
            style: {
              background: 'rgba(15, 15, 25, 0.9)',
              backdropFilter: 'blur(12px)',
              color: '#e8e9f3',
              border: '1px solid rgba(0, 217, 255, 0.2)'
            }
          }}
        />
      </div>
    </AuthProvider>
  );
}
