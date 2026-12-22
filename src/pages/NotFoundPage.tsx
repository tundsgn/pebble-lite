import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { EmptyState } from '@/ui';

export default function NotFoundPage() {
  return (
    <main id="main" className="pg-auth">
      <div className="pg-auth__card">
        <EmptyState headingLevel={1} icon={<Compass size={28} aria-hidden />} title="Page not found" action={<Link className="pb-btn pb-btn--primary" to="/overview/dashboard">Back to dashboard</Link>}>
          <span className="pg-404" aria-hidden>404</span>
          <br />The page you’re looking for moved or never existed.
        </EmptyState>
      </div>
    </main>
  );
}
