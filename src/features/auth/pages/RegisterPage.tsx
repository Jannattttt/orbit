import { Link } from 'react-router';

import { PageHeader } from '@/components/common/PageHeader';

export function RegisterPage() {
  return (
    <section className="space-y-6">
      <PageHeader title="Register" description="Create your Orbit account." />

      <p className="text-body text-muted-foreground">Registration will be implemented later.</p>

      <Link
        to="/login"
        className="inline-flex min-h-control-compact max-w-full items-center text-body font-medium underline underline-offset-4 pointer-coarse:min-h-control-touch"
      >
        Already have an account? Sign in
      </Link>
    </section>
  );
}
