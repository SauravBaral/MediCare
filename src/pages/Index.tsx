import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Shield, Users, Calendar, ArrowRight } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { Button } from '@/components/ui/button';
import { UserRole } from '@/types';
import { useAuth } from '@/contexts/AuthContext';

const roles: { role: UserRole; label: string; icon: React.ElementType; color: string; credentials: { email: string; password: string } }[] = [
  { role: 'admin', label: 'Administrator', icon: Shield, color: 'role-admin', credentials: { email: 'admin@medicare.com', password: 'admin123' } },
  { role: 'doctor', label: 'Doctor', icon: Users, color: 'role-doctor', credentials: { email: 'doctor@medicare.com', password: 'doctor123' } },
  { role: 'receptionist', label: 'Receptionist', icon: Calendar, color: 'role-receptionist', credentials: { email: 'receptionist@medicare.com', password: 'reception123' } },
  { role: 'patient', label: 'Patient', icon: Heart, color: 'role-patient', credentials: { email: 'patient@medicare.com', password: 'patient123' } },
];

export default function Index() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    const roleData = roles.find(r => r.role === role);
    if (roleData) {
      setSelectedRole(role);
      setEmail(roleData.credentials.email);
      setPassword(roleData.credentials.password);
      setError('');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    const success = await login(email, password, selectedRole);
    if (success) {
      navigate(`/${selectedRole}`);
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Logo size="md" />
          <p className="text-sm text-muted-foreground">Hospital Management System</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="medicare-hero-gradient py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl font-bold md:text-5xl lg:text-6xl">
            Welcome to Medicare
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            A comprehensive Hospital Management System designed for modern healthcare in Nepal. 
            Streamline patient care, appointments, billing, and medical records.
          </p>
        </div>
      </section>

      {/* Login Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-center mb-2">Sign In</h2>
            <p className="text-muted-foreground text-center mb-8">Select your role to continue</p>

            {/* Role Selection */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {roles.map(({ role, label, icon: Icon, color }) => (
                <button
                  key={role}
                  onClick={() => handleRoleSelect(role)}
                  className={`medicare-card p-6 text-center transition-all duration-200 hover:scale-105 ${
                    selectedRole === role ? 'ring-2 ring-primary border-primary' : ''
                  }`}
                >
                  <div className={`mx-auto mb-3 h-12 w-12 rounded-full ${color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="font-medium text-foreground">{label}</p>
                </button>
              ))}
            </div>

            {/* Login Form */}
            {selectedRole && (
              <form onSubmit={handleLogin} className="medicare-card p-6 max-w-md mx-auto animate-fade-in">
                <h3 className="font-display font-semibold text-lg mb-4 text-center capitalize">
                  {selectedRole} Login
                </h3>
                
                {error && (
                  <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 shadow-md" disabled={isLoading}>
                    {isLoading ? 'Signing in...' : 'Sign In'}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>

                <p className="mt-4 text-xs text-muted-foreground text-center">
                  Demo credentials are pre-filled. Click Sign In to continue.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
