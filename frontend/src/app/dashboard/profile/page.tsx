'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { initials, formatDate } from '@/lib/utils';
import { apiClient } from '@/lib/apiClient';

interface ProfileForm {
  name: string;
  college: string;
  graduationYear: string;
}

export default function ProfilePage() {
  const { user, refetchUser } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit } = useForm<ProfileForm>({
    defaultValues: {
      name: user?.name || '',
      college: user?.college || '',
      graduationYear: user?.graduationYear?.toString() || '',
    },
  });

  const onSubmit = async (data: ProfileForm) => {
    setSubmitting(true);
    try {
      await apiClient.patch('/users/me', {
        name: data.name,
        college: data.college,
        ...(data.graduationYear ? { graduationYear: Number(data.graduationYear) } : {}),
      });
      await refetchUser();
      toast.success('Profile updated.');
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Card className="flex items-center gap-5 p-6">
        <Avatar className="h-16 w-16">
          <AvatarImage src={user?.avatarUrl} alt={user?.name} />
          <AvatarFallback className="text-lg">{user ? initials(user.name) : '..'}</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="font-display text-xl font-semibold">{user?.name}</h2>
          <p className="text-sm text-[rgb(var(--muted))]">{user?.email}</p>
          {user?.createdAt && (
            <p className="mt-1 text-xs text-[rgb(var(--muted))]">Member since {formatDate(user.createdAt)}</p>
          )}
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edit Profile</CardTitle>
          <CardDescription>Update your personal information.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input id="name" {...register('name')} />
            </div>
            <div>
              <Label htmlFor="college">College / University</Label>
              <Input id="college" placeholder="e.g. IIT Delhi" {...register('college')} />
            </div>
            <div>
              <Label htmlFor="graduationYear">Graduation Year</Label>
              <Input id="graduationYear" type="number" placeholder="2026" {...register('graduationYear')} />
            </div>
            <Button type="submit" isLoading={submitting}>Save Changes</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
