export type SalesData = {
  id: string;
  title: string;
  parties: string[];
  value: number;
  type: string;
  deadline: string;
  notes: string;
};

export const initialSalesData: SalesData[] = [
  {
    id: '1',
    title: 'Deal 1',
    parties: ['Party 1', 'Party 2'],
    value: 1000,
    type: 'Contract',
    deadline: '2024-03-15',
    notes: 'Some notes about the deal',
  },
  {
    id: '2',
    title: 'Deal 2',
    parties: ['Party 3', 'Party 4'],
    value: 2000,
    type: 'Contract',
    deadline: '2024-03-20',
    notes: 'Some notes about the deal',
  },
];

export type Status = 'pending' | 'approved' | 'rejected';
export const statuses: Status[] = ['pending', 'approved', 'rejected'];

export type FilterState = {
  search: string;
  status: Status | null;
  dateRange: [Date, Date] | null;
};