'use client';

import { usePathname, useSearchParams } from 'next/navigation';

interface SearchProps {
  placeholder?: string;
}

export default function Search({ placeholder = 'Search...' }: SearchProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams?.get('query') ?? '';

  return (
    <form action={pathname} className="mb-4 flex w-full max-w-xl items-center gap-2">
      <label htmlFor="query" className="sr-only">
        Search invoices
      </label>
      <input
        id="query"
        name="query"
        defaultValue={query}
        type="search"
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
      />
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
      >
        Search
      </button>
    </form>
  );
}
