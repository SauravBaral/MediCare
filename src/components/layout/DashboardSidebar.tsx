import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserCog, 
  Calendar, 
  FileText, 
  ClipboardList, 
  CreditCard, 
  Bell, 
  Settings,
  LogOut,
  Stethoscope,
  Building2,
  BarChart3,
  MessageSquare,
  UserPlus,
  History,
  Pill
} from 'lucide-react';
import { Logo } from './Logo';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  // Admin items
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin', roles: ['admin'] },
  { label: 'Users', icon: Users, href: '/admin/users', roles: ['admin'] },
  { label: 'Doctors', icon: Stethoscope, href: '/admin/doctors', roles: ['admin'] },
  { label: 'Departments', icon: Building2, href: '/admin/departments', roles: ['admin'] },
  { label: 'Appointments', icon: Calendar, href: '/admin/appointments', roles: ['admin'] },
  { label: 'Reports', icon: BarChart3, href: '/admin/reports', roles: ['admin'] },
  { label: 'Settings', icon: Settings, href: '/admin/settings', roles: ['admin'] },

  // Doctor items
  { label: 'Dashboard', icon: LayoutDashboard, href: '/doctor', roles: ['doctor'] },
  { label: 'My Appointments', icon: Calendar, href: '/doctor/appointments', roles: ['doctor'] },
  { label: 'Patients', icon: Users, href: '/doctor/patients', roles: ['doctor'] },
  { label: 'Medical Records', icon: FileText, href: '/doctor/records', roles: ['doctor'] },
  { label: 'Prescriptions', icon: Pill, href: '/doctor/prescriptions', roles: ['doctor'] },
  { label: 'Messages', icon: MessageSquare, href: '/doctor/messages', roles: ['doctor'] },
  { label: 'Schedule', icon: ClipboardList, href: '/doctor/schedule', roles: ['doctor'] },

  // Receptionist items
  { label: 'Dashboard', icon: LayoutDashboard, href: '/receptionist', roles: ['receptionist'] },
  { label: 'Register Patient', icon: UserPlus, href: '/receptionist/register', roles: ['receptionist'] },
  { label: 'Appointments', icon: Calendar, href: '/receptionist/appointments', roles: ['receptionist'] },
  { label: 'Billing', icon: CreditCard, href: '/receptionist/billing', roles: ['receptionist'] },
  { label: 'Patients', icon: Users, href: '/receptionist/patients', roles: ['receptionist'] },

  // Patient items
  { label: 'Dashboard', icon: LayoutDashboard, href: '/patient', roles: ['patient'] },
  { label: 'Book Appointment', icon: Calendar, href: '/patient/book', roles: ['patient'] },
  { label: 'My Appointments', icon: ClipboardList, href: '/patient/appointments', roles: ['patient'] },
  { label: 'Medical History', icon: History, href: '/patient/history', roles: ['patient'] },
  { label: 'Prescriptions', icon: Pill, href: '/patient/prescriptions', roles: ['patient'] },
  { label: 'Bills', icon: CreditCard, href: '/patient/bills', roles: ['patient'] },
  { label: 'Messages', icon: MessageSquare, href: '/patient/messages', roles: ['patient'] },
];

export function DashboardSidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  if (!user) return null;

  const filteredItems = navItems.filter(item => item.roles.includes(user.role));

  const roleColors = {
    admin: 'from-medicare-purple to-purple-700',
    doctor: 'from-medicare-teal to-teal-700',
    receptionist: 'from-medicare-orange to-orange-700',
    patient: 'from-medicare-blue to-blue-700',
  };

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 medicare-sidebar">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 px-6 border-b border-sidebar-border">
          <Logo variant="white" size="md" />
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-sidebar-border">
          <div className={`rounded-lg bg-gradient-to-r ${roleColors[user.role]} p-4`}>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user.firstName[0]}{user.lastName[0]}
                </span>
              </div>
              <div>
                <p className="text-white font-medium text-sm">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-white/70 text-xs capitalize">{user.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {filteredItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                      isActive 
                        ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                        : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-sidebar-border">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 hover:bg-red-500/20 hover:text-red-400 transition-all duration-200"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
