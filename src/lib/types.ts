interface User {
  id: string;
  createdAt: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
  avatar: string;
}

interface SalesData {
  id: string;
  createdAt: string;
  userId: string;
  pipeline: string;
  stage: string;
  conversionRate: number;
  revenue: number;
}

interface Forecast {
  id: string;
  createdAt: string;
  salesDataId: string;
  forecastDate: string;
  predictedRevenue: number;
}

interface Pipeline {
  id: string;
  createdAt: string;
  name: string;
  stages: string[];
}

interface Stage {
  id: string;
  createdAt: string;
  name: string;
  conversionRate: number;
}

interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

interface Stat {
  totalRevenue: number;
  growthRate: string;
  monthlyRevenue: string;
  activeUsers: number;
}

interface RecentActivity {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  type: string;
}

export {
  User,
  SalesData,
  Forecast,
  Pipeline,
  Stage,
  ApiResponse,
  PaginatedResponse,
  Stat,
  RecentActivity,
};