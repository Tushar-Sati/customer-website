import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db/client';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const tickets = await dbClient.getTickets();
    return NextResponse.json(tickets);
  } catch (error) {
    console.error("Error fetching tickets list:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
