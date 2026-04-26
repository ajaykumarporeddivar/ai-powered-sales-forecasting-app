import { Response } from 'next';
import { customers, products, sales } from '@/lib/data';

export async function GET(): Promise<Response> {
  const STATS = {
    customers: customers.length,
    products: products.length,
    sales: sales.length,
  };

  return Response.json({
    ok: true,
    data: {
      customers,
      products,
      sales,
      stats: STATS,
    },
  });
}

export async function POST({ request }: any): Promise<Response> {
  const data = await request.json();
  console.log(data);

  return Response.json({
    ok: true,
    message: 'Demo mode — data not persisted',
  }, {
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  });
}