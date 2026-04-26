import type { ReactNode } from 'react';
import { useClient } from 'react';
import { FiSettings, FiTrendingUp, FiUsers, FiList, FiChartBar, FiDollarSign, FiPercent } from 'lucide-react';
import clsx from 'clsx';
import { AppSidebar, AppHeader } from '@/components/layout';
import { DemoBanner } from '@/components/layout';

useClient;

interface NavItem {
  label: string;
  href: string;
  icon: JSX.Element;
}

const navItems: NavItem[] = [
  { label: 'Data Ingestion', href: '/dashboard/data-ingestion', icon: <FiSettings size={20} /> },
  { label: 'AI-Powered Forecasting', href: '/dashboard/ai-forecasting', icon: <FiTrendingUp size={20} /> },
  { label: 'Pipeline Management', href: '/dashboard/pipeline-management', icon: <FiUsers size={20} /> },
  { label: 'Real-Time Insights', href: '/dashboard/real-time-insights', icon: <FiList size={20} /> },
  { label: 'Sales Analytics', href: '/dashboard/sales-analytics', icon: <FiChartBar size={20} /> },
  { label: 'Revenue Forecasting', href: '/dashboard/revenue-forecasting', icon: <FiDollarSign size={20} /> },
  { label: 'Performance Metrics', href: '/dashboard/performance-metrics', icon: <FiPercent size={20} /> },
];

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex h-screen">
      <AppSidebar navItems={navItems} />
      <div className="flex-1 overflow-y-auto">
        <AppHeader />
        <DemoBanner />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
};

export default Layout;