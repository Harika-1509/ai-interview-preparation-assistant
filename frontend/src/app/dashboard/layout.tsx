import { AuthGuard } from '@/components/layout/AuthGuard';
import { Sidebar } from '@/components/layout/Sidebar';
import { DashboardNavbar } from '@/components/layout/DashboardNavbar';

export default function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-radial-fade">
        <Sidebar />
        <DashboardNavbar />
        <main className="px-6 py-8 lg:pl-72">{children}</main>
      </div>
    </AuthGuard>
  );
}
