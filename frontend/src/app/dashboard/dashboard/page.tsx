'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText, Target, TrendingUp, FilePlus2, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScoreGauge } from '@/components/report/ScoreGauge';
import { useAuth } from '@/hooks/useAuth';
import { useDashboardStats } from '@/hooks/useReports';
import { formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: stats, isLoading } = useDashboardStats();

  const statCards = [
    { label: 'Total Reports', value: stats?.totalReports ?? 0, icon: FileText },
    { label: 'Completed', value: stats?.completedReports ?? 0, icon: TrendingUp },
    { label: 'Avg ATS Score', value: `${stats?.avgAtsScore ?? 0}%`, icon: Target },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]} 👋</h2>
          <p className="text-sm text-[rgb(var(--muted))]">Here's where your interview prep stands.</p>
        </div>
        <Button asChild>
          <Link href="/new-report">
            <FilePlus2 className="h-4 w-4" /> New Report
          </Link>
        </Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {statCards.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[rgb(var(--muted))]">{s.label}</p>
                  <p className="mt-1 font-display text-2xl font-bold">{isLoading ? '—' : s.value}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
                  <s.icon className="h-5 w-5 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Latest Report</CardTitle>
          </CardHeader>
          <CardContent>
            {stats?.latestReport ? (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <h4 className="font-medium">{stats.latestReport.title}</h4>
                    <Badge variant={stats.latestReport.status === 'completed' ? 'success' : 'warning'}>
                      {stats.latestReport.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-[rgb(var(--muted))]">{formatDate(stats.latestReport.createdAt)}</p>
                  <Button asChild variant="link" className="mt-2 px-0">
                    <Link href={`/reports/${stats.latestReport._id}`}>
                      View report <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                <p className="text-sm text-[rgb(var(--muted))]">No reports yet. Generate your first one.</p>
                <Button asChild size="sm">
                  <Link href="/new-report">Generate Report</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col items-center justify-center p-6">
          <p className="mb-4 text-sm font-medium text-[rgb(var(--muted))]">Avg Readiness</p>
          <ScoreGauge score={stats?.avgReadinessScore ?? 0} label="Readiness" size={130} />
        </Card>
      </div>
    </div>
  );
}
