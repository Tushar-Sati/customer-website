import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db/client';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const customers = await dbClient.getCustomers();
    return NextResponse.json(customers);
  } catch (error) {
    console.error("Error fetching customers list:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
