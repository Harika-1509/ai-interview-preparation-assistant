'use client';
import { useParams, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useReport, useToggleFavorite, useDeleteReport } from '@/hooks/useReports';
import { ReportHeader } from '@/components/report/ReportHeader';
import { ReportRenderer } from '@/components/report/ReportRenderer';
import { ReportProcessingState, ReportFailedState } from '@/components/report/ReportStates';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function ReportDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading } = useReport(params.id);
  const toggleFavorite = useToggleFavorite();
  const deleteReport = useDeleteReport();
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-brand-500" />
      </div>
    );
  }

  const report = data?.data.report;
  if (!report) return <p className="text-center text-[rgb(var(--muted))]">Report not found.</p>;

  const handleDelete = async () => {
    await deleteReport.mutateAsync(report._id);
    router.push('/reports');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <ReportHeader
        report={report}
        onToggleFavorite={() => toggleFavorite.mutate(report._id)}
        isFavoriteLoading={toggleFavorite.isPending}
        onDelete={() => setDeleteOpen(true)}
      />

      {report.status === 'completed' && <ReportRenderer sections={report.sections || {}} />}
      {(report.status === 'processing' || report.status === 'queued') && <ReportProcessingState />}
      {report.status === 'failed' && <ReportFailedState message={report.errorMessage} />}

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this report?</DialogTitle>
            <DialogDescription>This action cannot be undone. Your resume file will also be removed.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} isLoading={deleteReport.isPending}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
