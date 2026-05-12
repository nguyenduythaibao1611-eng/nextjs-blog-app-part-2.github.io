export function CardSkeleton() {
  return (
    <div className="rounded-xl bg-gray-100 p-2 shadow-sm">
      <div className="flex p-4">
        <div className="h-5 w-5 rounded-md bg-gray-200" />
        <div className="ml-2 h-6 w-16 rounded-md bg-gray-200" />
      </div>
      <div className="flex items-center justify-center truncate rounded-xl bg-white px-4 py-8">
        <div className="h-7 w-20 rounded-md bg-gray-200" />
      </div>
    </div>
  );
}

/* 👉 THÊM 2 CÁI NÀY */

export function RevenueChartSkeleton() {
  return <div className="w-full h-40 bg-gray-100 rounded-xl" />;
}

export function LatestInvoicesSkeleton() {
  return <div className="w-full h-40 bg-gray-100 rounded-xl" />;
}