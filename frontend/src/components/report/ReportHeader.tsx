'use client';
import { Download, Star, Trash2, Building2, Briefcase, Calendar } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScoreGauge } from './ScoreGauge';
import { Report } from '@/types';
import { formatDate } from '@/lib/utils';

interface ReportHeaderProps {
  report: Report;
  onToggleFavorite: () => void;
  onDelete: () => void;
  isFavoriteLoading?: boolean;
}

export function ReportHeader({ report, onToggleFavorite, onDelete, isFavoriteLoading }: ReportHeaderProps) {
  return (
    <Card className="p-6 md:p-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h2 className="font-display text-2xl font-bold">{report.title}</h2>
            <Badge variant={report.status === 'completed' ? 'success' : report.status === 'failed' ? 'danger' : 'warning'}>
              {report.status}
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[rgb(var(--muted))]">
            <span className="flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /> {report.input.targetRole}</span>
            <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" /> {report.input.targetCompany}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {formatDate(report.createdAt)}</span>
          </div>
          <div className="mt-4 flex gap-2">
            <Button variant="secondary" size="sm" onClick={onToggleFavorite} isLoading={isFavoriteLoading}>
              <Star className={`h-3.5 w-3.5 ${report.isFavorite ? 'fill-accent-amber text-accent-amber' : ''}`} />
              {report.isFavorite ? 'Favorited' : 'Favorite'}
            </Button>
            <Button variant="secondary" size="sm" asChild>
              <a href={report.input.resumeUrl} target="_blank" rel="noopener noreferrer">
                <Download className="h-3.5 w-3.5" /> Resume
              </a>
            </Button>
            <Button variant="outline" size="sm" onClick={onDelete} className="text-accent-rose hover:bg-accent-rose/10">
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </Button>
          </div>
        </div>

        {report.status === 'completed' && (
          <div className="flex items-center gap-6">
            <ScoreGauge score={report.atsScore || 0} label="ATS Score" size={110} />
            <ScoreGauge score={report.overallReadinessScore || 0} label="Readiness" size={110} />
          </div>
        )}
      </div>
    </Card>
  );
}
