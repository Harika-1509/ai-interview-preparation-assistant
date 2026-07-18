'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { ResumeDropzone } from '@/components/form/ResumeDropzone';
import { GenerationProgress } from '@/components/form/GenerationProgress';
import { useAuth } from '@/hooks/useAuth';
import { useCreateReport } from '@/hooks/useReports';

const formSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  targetRole: z.string().trim().min(2, 'Target role is required'),
  targetCompany: z.string().trim().min(1, 'Target company is required'),
  experience: z.string().min(1, 'Select your experience level'),
  skills: z.string().trim().min(2, 'List at least one skill'),
  interviewType: z.string().min(1, 'Select an interview type'),
});
type FormValues = z.infer<typeof formSchema>;

const EXPERIENCE_OPTIONS = ['Fresher / Student', '0-1 years', '1-3 years', '3-5 years', '5+ years'];
const INTERVIEW_TYPES = ['Technical', 'HR', 'Behavioral', 'Managerial', 'Full Loop'];

export default function NewReportPage() {
  const { user } = useAuth();
  const router = useRouter();
  const createReport = useCreateReport();
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [uploadPct, setUploadPct] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: user?.name || '', email: user?.email || '' },
  });

  const onSubmit = async (values: FormValues) => {
    if (!file) {
      setFileError('Please upload your resume.');
      return;
    }
    setFileError('');
    setIsSubmitting(true);
    setUploadPct(0);

    try {
      const res = await createReport.mutateAsync({
        ...values,
        skills: values.skills.split(',').map((s) => s.trim()).filter(Boolean),
        resume: file,
        onProgress: setUploadPct,
      });
      router.push(`/reports/${res.data.report._id}`);
    } catch {
      setIsSubmitting(false);
    }
  };

  if (isSubmitting) {
    return (
      <div className="mx-auto max-w-xl">
        <Card>
          <GenerationProgress uploadPct={uploadPct} />
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Generate Your Interview Prep Report</CardTitle>
          <CardDescription>Fill in your details and upload your resume to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <ResumeDropzone file={file} onChange={setFile} error={fileError} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" error={!!errors.name} {...register('name')} />
                {errors.name && <p className="mt-1 text-xs text-accent-rose">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" error={!!errors.email} {...register('email')} />
                {errors.email && <p className="mt-1 text-xs text-accent-rose">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="targetRole">Target role</Label>
                <Input id="targetRole" placeholder="e.g. Backend Engineer" error={!!errors.targetRole} {...register('targetRole')} />
                {errors.targetRole && <p className="mt-1 text-xs text-accent-rose">{errors.targetRole.message}</p>}
              </div>
              <div>
                <Label htmlFor="targetCompany">Target company</Label>
                <Input id="targetCompany" placeholder="e.g. Google" error={!!errors.targetCompany} {...register('targetCompany')} />
                {errors.targetCompany && <p className="mt-1 text-xs text-accent-rose">{errors.targetCompany.message}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="experience">Experience level</Label>
                <Controller
                  control={control}
                  name="experience"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="experience"><SelectValue placeholder="Select experience" /></SelectTrigger>
                      <SelectContent>
                        {EXPERIENCE_OPTIONS.map((opt) => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.experience && <p className="mt-1 text-xs text-accent-rose">{errors.experience.message}</p>}
              </div>
              <div>
                <Label htmlFor="interviewType">Interview type</Label>
                <Controller
                  control={control}
                  name="interviewType"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="interviewType"><SelectValue placeholder="Select type" /></SelectTrigger>
                      <SelectContent>
                        {INTERVIEW_TYPES.map((opt) => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.interviewType && <p className="mt-1 text-xs text-accent-rose">{errors.interviewType.message}</p>}
              </div>
            </div>

            <div>
              <Label htmlFor="skills">Key skills</Label>
              <Input id="skills" placeholder="e.g. React, Node.js, System Design" error={!!errors.skills} {...register('skills')} />
              <p className="mt-1 text-xs text-[rgb(var(--muted))]">Comma-separated.</p>
              {errors.skills && <p className="mt-1 text-xs text-accent-rose">{errors.skills.message}</p>}
            </div>

            <Button type="submit" className="w-full" size="lg">
              Generate My Report
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
