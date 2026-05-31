import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db/client';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const stats = await dbClient.getDashboardStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Error generating dashboard stats:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
