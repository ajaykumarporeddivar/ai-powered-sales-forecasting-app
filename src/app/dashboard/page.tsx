import type { ReactNode } from 'react';
import { useClient } from 'react';
import { FiCalendar, FiUsers, FiEdit, FiEye } from 'lucide-react';
import clsx from 'clsx';
import { StatCard, Card, CardHeader, CardTitle, CardContent, Badge, Avatar } from '@/components/ui';
import { STATS, MOCK_CUSTOMERS, RECENT_ACTIVITY, DEMO_USER } from '@/lib/data';

useClient;

const STAT_CARD_PROPS = [
  {
    label: 'Total Customers',
    value: STATS.totalCustomers,
    icon: <FiUsers size={20} />,
  },
  {
    label: 'Active Customers',
    value: STATS.activeCustomers,
    icon: <FiUsers size={20} />,
  },
  {
    label: 'Potential Revenue',
    value: STATS.potentialRevenue,
    icon: <FiDollarSign size={20} />,
  },
  {
    label: 'Conversion Rate',
    value: STATS.conversionRate,
    icon: <FiPercent size={20} />,
  },
];

const Page = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Good morning, {DEMO_USER.name} - {new Date().toLocaleDateString()}
      </h1>
      <div className="grid grid-cols-4 gap-4">
        {STAT_CARD_PROPS.map((stat, index) => (
          <StatCard key={index} label={stat.label} value={stat.value} icon={stat.icon} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="col-span-2 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <table className="w-full table-auto">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2">Name</th>
                    <th className="px-4 py-2">Email</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_CUSTOMERS.slice(0, 8).map((customer, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-100' : 'bg-white'}>
                      <td className="px-4 py-2">{customer.name}</td>
                      <td className="px-4 py-2">{customer.email}</td>
                      <td className="px-4 py-2">
                        <Badge variant={customer.status === 'active' ? 'success' : 'inactive'}>
                          {customer.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-2">
                        <button className="mr-2 text-blue-500 hover:text-blue-700">
                          <FiEye size={16} />
                        </button>
                        <button className="text-blue-500 hover:text-blue-700">
                          <FiEdit size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
        <div className="col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ul>
                {RECENT_ACTIVITY.slice(0, 5).map((activity, index) => (
                  <li key={index} className="py-2">
                    <Avatar initials={activity.user.initials} className="mr-2" />
                    {activity.action} {activity.timeAgo}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mt-4">
        <button className="col-span-1 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">
          New Customer
        </button>
        <button className="col-span-1 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">
          Send Email
        </button>
        <button className="col-span-1 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">
          Create Contract
        </button>
        <button className="col-span-1 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded">
          View Reports
        </button>
      </div>
    </div>
  );
};

export default Page;