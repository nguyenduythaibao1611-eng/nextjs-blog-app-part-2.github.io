import { fetchFilteredInvoices, fetchInvoicesPages } from '@/app/lib/data';
import Search from '@/ui/search';
import InvoicesTable from '@/ui/invoices/table';
import Pagination from '@/ui/invoices/pagination';

export default async function Page({
  searchParams,
}: {
  searchParams?: { query?: string; page?: string };
}) {
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;

  const invoices = await fetchFilteredInvoices(query, currentPage);
  const totalPages = await fetchInvoicesPages(query);

  return (
    <div>
      <Search placeholder="Search invoices..." />
      <InvoicesTable invoices={invoices} />
      <Pagination totalPages={totalPages} />
    </div>
  );
}