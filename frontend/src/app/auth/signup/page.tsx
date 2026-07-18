'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'At least 8 characters')
    .regex(/[A-Z]/, 'Needs an uppercase letter')
    .regex(/[0-9]/, 'Needs a number'),
});
type SignupForm = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { signup } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({ resolver: zodResolver(signupSchema) });

  const onSubmit = async (data: SignupForm) => {
    setSubmitting(true);
    try {
      await signup(data);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="p-2">
      <CardHeader>
        <CardTitle className="text-2xl">Create your account</CardTitle>
        <CardDescription>Start generating personalized interview prep reports.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" placeholder="Jane Doe" error={!!errors.name} {...register('name')} />
            {errors.name && <p className="mt-1 text-xs text-accent-rose">{errors.name.message}</p>}
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" error={!!errors.email} {...register('email')} />
            {errors.email && <p className="mt-1 text-xs text-accent-rose">{errors.email.message}</p>}
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" error={!!errors.password} {...register('password')} />
            {errors.password && <p className="mt-1 text-xs text-accent-rose">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full" isLoading={submitting}>
            Create account
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-[rgb(var(--muted))]">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-brand-500 hover:underline">Log in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
