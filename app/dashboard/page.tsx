// app/dashboard/(overview)/page.tsx
import { Suspense } from 'react';
import { CardSkeleton, RevenueChartSkeleton, LatestInvoicesSkeleton } from '@/ui/skeletons';
import RevenueChart from '@/ui/dashboard/revenue-chart';
import LatestInvoices from '@/ui/dashboard/latest-invoices';
import CardWrapper from '@/ui/dashboard/cards';

export default async function Page() {
  return (
    <main>
      {/* Hiện ngay lập tức — không cần data */}
      <h1>Dashboard</h1>

      {/* Hiện skeleton trong lúc chờ — mỗi phần độc lập */}
      <Suspense fallback={<CardSkeleton />}>
        <CardWrapper />
      </Suspense>

      <Suspense fallback={<RevenueChartSkeleton />}>
        <RevenueChart />  {/* fetch 3 giây nhưng không chặn gì khác */}
      </Suspense>

      <Suspense fallback={<LatestInvoicesSkeleton />}>
        <LatestInvoices />
      </Suspense>
    </main>
  );
}