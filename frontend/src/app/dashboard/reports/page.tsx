'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FileText, Star, ChevronLeft, ChevronRight, FilePlus2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useReportsList } from '@/hooks/useReports';
import { formatDate } from '@/lib/utils';

const statusVariant: Record<string, 'success' | 'warning' | 'danger'> = {
  completed: 'success',
  processing: 'warning',
  queued: 'warning',
  failed: 'danger',
};

export default function ReportsHistoryPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useReportsList(page);

  const reports = data?.data.reports || [];
  const totalPages = data?.data.totalPages || 1;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Report History</h2>
          <p className="text-sm text-[rgb(var(--muted))]">All your generated interview prep reports.</p>
        </div>
        <Button asChild>
          <Link href="/new-report"><FilePlus2 className="h-4 w-4" /> New Report</Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-24 rounded-2xl skeleton-shimmer" />)}
        </div>
      ) : reports.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-16 text-center">
          <FileText className="h-8 w-8 text-[rgb(var(--muted))]" />
          <p className="text-sm text-[rgb(var(--muted))]">No reports yet.</p>
          <Button asChild size="sm"><Link href="/new-report">Generate your first report</Link></Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {reports.map((r) => (
            <Link key={r._id} href={`/reports/${r._id}`}>
              <Card className="flex items-center justify-between p-5 transition-colors hover:border-brand-500/40">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15">
                    <FileText className="h-5 w-5 text-brand-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{r.title}</p>
                      {r.isFavorite && <Star className="h-3.5 w-3.5 fill-accent-amber text-accent-amber" />}
                    </div>
                    <p className="text-xs text-[rgb(var(--muted))]">{formatDate(r.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {r.status === 'completed' && (
                    <span className="hidden text-sm font-medium sm:block">ATS {r.atsScore ?? '—'}</span>
                  )}
                  <Badge variant={statusVariant[r.status]}>{r.status}</Badge>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <Button variant="secondary" size="icon" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-[rgb(var(--muted))]">Page {page} of {totalPages}</span>
          <Button variant="secondary" size="icon" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
