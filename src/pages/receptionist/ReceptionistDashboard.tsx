import { Calendar, UserPlus, CreditCard } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { AppointmentCard } from '@/components/dashboard/AppointmentCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { mockAppointments, mockBills } from '@/lib/mock-data';

export default function ReceptionistDashboard() {
  const todayAppointments = mockAppointments.filter(a => 
    new Date(a.date).toDateString() === new Date().toDateString()
  );
  const pendingBills = mockBills.filter(b => b.status === 'pending');

  return (
    <DashboardLayout title="Receptionist Dashboard" subtitle="Manage appointments and billing">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatCard title="Today's Appointments" value={todayAppointments.length} icon={Calendar} variant="primary" />
        <StatCard title="New Registrations Today" value={5} icon={UserPlus} variant="success" />
        <StatCard title="Pending Bills" value={pendingBills.length} icon={CreditCard} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 medicare-card">
          <div className="p-4 border-b border-border">
            <h3 className="font-display font-semibold">Upcoming Appointments</h3>
          </div>
          <div className="p-4 space-y-4">
            {mockAppointments.slice(0, 4).map(apt => (
              <AppointmentCard key={apt.id} appointment={apt} />
            ))}
          </div>
        </div>
        <QuickActions role="receptionist" />
      </div>
    </DashboardLayout>
  );
}
