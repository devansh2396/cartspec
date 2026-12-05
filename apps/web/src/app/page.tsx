import { Suspense } from 'react';
import { AuditWorkbench } from '@/components/AuditWorkbench';

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-24 text-center text-sm text-zinc-400">
          Loading CartSpec Agentic Storefront Auditor...
        </div>
      }
    >
      <AuditWorkbench />
    </Suspense>
  );
}
