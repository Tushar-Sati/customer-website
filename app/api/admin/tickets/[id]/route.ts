import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db/client';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const ticket = await dbClient.getTicketById(params.id);
    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }
    return NextResponse.json(ticket);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const success = await dbClient.updateTicket(params.id, body);
    if (!success) {
      return NextResponse.json({ error: 'Ticket not found or update failed' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Ticket updated successfully' });
  } catch (error) {
    console.error("Error updating ticket:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
