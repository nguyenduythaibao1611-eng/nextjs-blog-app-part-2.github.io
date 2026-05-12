// app/ui/dashboard/revenue-chart.tsx — tự fetch data

import { fetchRevenue } from "@/app/lib/data";
import { BarChart } from '@/ui/dashboard/charts';
export default async function RevenueChart() {
  const revenue = await fetchRevenue(); // fetch trong component, không phải page
  return <BarChart data={revenue} />;
}