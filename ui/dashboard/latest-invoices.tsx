import { fetchLatestInvoices } from "@/app/lib/data";

export default async function LatestInvoices() {
  const latestInvoices = await fetchLatestInvoices();
  return (
    <div className="flex w-full flex-col md:col-span-4">
      <h2 className="mb-4 text-xl md:text-2xl">Latest Invoices</h2>
      <div className="flex grow flex-col justify-between rounded-xl bg-gray-50 p-4">
        {latestInvoices.length > 0 ? (
          <div className="bg-white px-6">
            {latestInvoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between py-4">
                <div className="flex items-center">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold md:text-base">
                      {invoice.name}
                    </p>
                    <p className="hidden text-sm text-gray-500 sm:block">
                      {invoice.email}
                    </p>
                  </div>
                </div>
                <p className="truncate text-sm font-medium md:text-base">
                  {invoice.amount}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No invoices found.</p>
        )}
      </div>
    </div>
  );
}