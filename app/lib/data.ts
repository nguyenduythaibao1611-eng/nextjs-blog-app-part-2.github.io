import { sql } from '@vercel/postgres';
import { notFound } from 'next/navigation';

export const ITEMS_PER_PAGE = 6;

export type CustomerField = {
  id: string;
  name: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type InvoiceForm = {
  id: string;
  customer_id: string;
  amount: number;
  status: 'pending' | 'paid';
};

export async function fetchCustomers() {
  const data = await sql<CustomerField>`
    SELECT id, name FROM customers ORDER BY name ASC
  `;
  return data.rows;
}

export async function fetchInvoiceById(id: string) {
  const data = await sql<InvoiceForm>`SELECT * FROM invoices WHERE id = ${id}`;
  const invoice = data.rows[0];

  if (!invoice) {
    notFound(); // ném ra "not found" signal → render not-found.tsx
  }

  return invoice;
}

type Revenue = {
  month: string;
  revenue: number;
};

type LatestInvoiceRaw = {
  id: string;
  name: string;
  email: string;
  amount: number;
};

export async function fetchRevenue() {
  const data = await sql<Revenue>`
    SELECT * FROM revenue ORDER BY month
  `;
  return data.rows;
}

export async function fetchLatestInvoices() {
  const data = await sql<LatestInvoiceRaw>`
    SELECT invoices.amount, customers.name, customers.email, invoices.id
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    ORDER BY invoices.date DESC
    LIMIT 5
  `;
  return data.rows;
}

type InvoiceWithCustomer = {
  id: string;
  amount: number;
  date: string;
  status: string;
  name: string;
  email: string;
  image_url: string;
};

export async function fetchCardData() {
  const data = await sql`
    SELECT
      (SELECT COUNT(*) FROM invoices) AS numberOfInvoices,
      (SELECT COUNT(*) FROM customers) AS numberOfCustomers,
      (SELECT COALESCE(SUM(amount), 0) FROM invoices WHERE status = 'paid') AS totalPaidInvoices,
      (SELECT COALESCE(SUM(amount), 0) FROM invoices WHERE status = 'pending') AS totalPendingInvoices
  `;
  return data.rows[0];
}

export async function fetchFilteredInvoices(query: string, currentPage: number) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  const data = await sql<InvoiceWithCustomer>`
    SELECT
      invoices.id,
      invoices.amount,
      invoices.date,
      invoices.status,
      customers.name,
      customers.email,
      customers.image_url
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE
      customers.name ILIKE ${`%${query}%`} OR
      customers.email ILIKE ${`%${query}%`} OR
      invoices.amount::text ILIKE ${`%${query}%`} OR
      invoices.date::text ILIKE ${`%${query}%`} OR
      invoices.status ILIKE ${`%${query}%`}
    ORDER BY invoices.date DESC
    LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
  `;

  return data.rows as InvoiceWithCustomer[];
}

export async function fetchInvoicesPages(query: string) {
  const data = await sql`
    SELECT COUNT(*)
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE
      customers.name ILIKE ${`%${query}%`} OR
      customers.email ILIKE ${`%${query}%`} OR
      invoices.amount::text ILIKE ${`%${query}%`} OR
      invoices.date::text ILIKE ${`%${query}%`} OR
      invoices.status ILIKE ${`%${query}%`}
  `;

  const total = Number(data.rows[0].count);
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  return totalPages;
}