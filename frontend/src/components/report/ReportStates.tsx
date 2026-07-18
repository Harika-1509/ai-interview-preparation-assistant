import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GenerationProgress } from '@/components/form/GenerationProgress';
import { AlertTriangle, Mail } from 'lucide-react';
import Link from 'next/link';

export function ReportProcessingState() {
  return (
    <Card>
      <GenerationProgress uploadPct={100} />
      <div className="flex items-center justify-center gap-2 border-t border-surface-border px-6 py-4 text-center text-xs text-[rgb(var(--muted))]">
        <Mail className="h-3.5 w-3.5" />
        We'll also email your report once it's ready — this page updates automatically.
      </div>
    </Card>
  );
}

export function ReportFailedState({ message }: { message?: string }) {
  return (
    <Card className="flex flex-col items-center gap-4 p-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-rose/15">
        <AlertTriangle className="h-6 w-6 text-accent-rose" />
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold">Report generation failed</h3>
        <p className="mt-1 max-w-sm text-sm text-[rgb(var(--muted))]">
          {message || 'Something went wrong while generating your report. Please try submitting again.'}
        </p>
      </div>
      <Button asChild>
        <Link href="/new-report">Try Again</Link>
      </Button>
    </Card>
  );
}
