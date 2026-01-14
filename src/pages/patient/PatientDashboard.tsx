import { Calendar, FileText, Pill, CreditCard } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { AppointmentCard } from '@/components/dashboard/AppointmentCard';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { mockAppointments, mockPrescriptions, mockBills } from '@/lib/mock-data';
import { useAuth } from '@/contexts/AuthContext';

export default function PatientDashboard() {
  const { user } = useAuth();
  const myAppointments = mockAppointments.filter(a => a.patientId === 'p1');
  const upcomingAppointments = myAppointments.filter(a => a.status !== 'completed');

  return (
    <DashboardLayout title="Patient Dashboard" subtitle={`Welcome, ${user?.firstName} ${user?.lastName}`}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <StatCard title="Upcoming Appointments" value={upcomingAppointments.length} icon={Calendar} variant="primary" />
        <StatCard title="Medical Records" value={3} icon={FileText} />
        <StatCard title="Active Prescriptions" value={mockPrescriptions.length} icon={Pill} variant="success" />
        <StatCard title="Pending Bills" value={1} icon={CreditCard} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 medicare-card">
          <div className="p-4 border-b border-border">
            <h3 className="font-display font-semibold">My Appointments</h3>
          </div>
          <div className="p-4 space-y-4">
            {myAppointments.map(apt => (
              <AppointmentCard key={apt.id} appointment={apt} showPatient={false} />
            ))}
          </div>
        </div>
        <QuickActions role="patient" />
      </div>
    </DashboardLayout>
  );
}
