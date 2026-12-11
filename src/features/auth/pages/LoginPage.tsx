import { Link } from 'react-router';

import { PageHeader } from '@/components/common/PageHeader';

export function LoginPage() {
  return (
    <section className="space-y-6">
      <PageHeader title="Login" description="Sign in to your Orbit workspace." />

      <p className="text-body text-muted-foreground">Authentication will be implemented later.</p>

      <Link
        to="/register"
        className="inline-flex min-h-control-compact max-w-full items-center text-body font-medium underline underline-offset-4 pointer-coarse:min-h-control-touch"
      >
        Create an account
      </Link>
    </section>
  );
}
