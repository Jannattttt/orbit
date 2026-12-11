import { Link } from 'react-router';

import { PageHeader } from '@/components/common/PageHeader';

export function LoginPage() {
  return (
    <section className="space-y-6">
      <PageHeader title="Login" description="Sign in to your Orbit workspace." />

      <p className="text-sm text-muted-foreground">Authentication will be implemented later.</p>

      <Link to="/register" className="text-sm font-medium underline">
        Create an account
      </Link>
    </section>
  );
}
