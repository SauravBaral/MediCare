import { Users, Stethoscope, Calendar, CreditCard, TrendingUp } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { AppointmentCard } from '@/components/dashboard/AppointmentCard';
import { mockAppointments, mockDashboardStats } from '@/lib/mock-data';

export default function AdminDashboard() {
  const todayAppointments = mockAppointments.filter(a => 
    new Date(a.date).toDateString() === new Date().toDateString()
  );

  return (
    <DashboardLayout title="Admin Dashboard" subtitle="Welcome back, Administrator">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total Patients"
          value={mockDashboardStats.totalPatients.toLocaleString()}
          icon={Users}
          trend={{ value: 12.5, isPositive: true }}
          variant="primary"
        />
        <StatCard
          title="Total Doctors"
          value={mockDashboardStats.totalDoctors}
          icon={Stethoscope}
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="Today's Appointments"
          value={mockDashboardStats.todayAppointments}
          icon={Calendar}
          variant="success"
        />
        <StatCard
          title="Revenue (NPR)"
          value={`Rs. ${mockDashboardStats.revenue.toLocaleString()}`}
          icon={TrendingUp}
          trend={{ value: 15.3, isPositive: true }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <div className="lg:col-span-2">
          <div className="medicare-card">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-display font-semibold">Today's Appointments</h3>
              <span className="text-sm text-muted-foreground">{todayAppointments.length} scheduled</span>
            </div>
            <div className="p-4 space-y-4">
              {todayAppointments.length > 0 ? (
                todayAppointments.map(apt => (
                  <AppointmentCard key={apt.id} appointment={apt} />
                ))
              ) : (
                <p className="text-muted-foreground text-center py-8">No appointments scheduled for today</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <QuickActions role="admin" />
          <RecentActivity />
        </div>
      </div>
    </DashboardLayout>
  );
}
