import { Calendar, Users, ClipboardList } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { AppointmentCard } from '@/components/dashboard/AppointmentCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { mockAppointments } from '@/lib/mock-data';
import { useAuth } from '@/contexts/AuthContext';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const doctorAppointments = mockAppointments.filter(a => a.doctorId === 'd1');
  const todayAppointments = doctorAppointments.filter(a => 
    new Date(a.date).toDateString() === new Date().toDateString()
  );

  return (
    <DashboardLayout title="Doctor Dashboard" subtitle={`Welcome, ${user?.firstName} ${user?.lastName}`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatCard title="Today's Appointments" value={todayAppointments.length} icon={Calendar} variant="primary" />
        <StatCard title="Total Patients" value={15} icon={Users} />
        <StatCard title="Pending Consultations" value={3} icon={ClipboardList} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 medicare-card">
          <div className="p-4 border-b border-border">
            <h3 className="font-display font-semibold">Today's Schedule</h3>
          </div>
          <div className="p-4 space-y-4">
            {todayAppointments.map(apt => (
              <AppointmentCard key={apt.id} appointment={apt} showDoctor={false} />
            ))}
          </div>
        </div>
        <QuickActions role="doctor" />
      </div>
    </DashboardLayout>
  );
}
