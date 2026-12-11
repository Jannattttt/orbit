import { Link } from 'react-router';

import { PageHeader } from '@/components/common/PageHeader';

export function RegisterPage() {
  return (
    <section className="space-y-6">
      <PageHeader title="Register" description="Create your Orbit account." />

      <p className="text-sm text-muted-foreground">Registration will be implemented later.</p>

      <Link to="/login" className="text-sm font-medium underline">
        Already have an account? Sign in
      </Link>
    </section>
  );
}
