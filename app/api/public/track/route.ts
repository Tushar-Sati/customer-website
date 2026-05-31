import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db/client';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ticketNumber = searchParams.get('ticket');
    const mobile = searchParams.get('mobile');

    if (!ticketNumber || !mobile) {
      return NextResponse.json({ error: 'Ticket number and mobile number are required' }, { status: 400 });
    }

    const ticket = await dbClient.getTicketById(ticketNumber);
    
    if (!ticket || !ticket.customer || ticket.customer.mobile !== mobile) {
      return NextResponse.json({ error: 'Ticket not found or mobile number mismatch' }, { status: 404 });
    }

    // Return sanitized public tracking details (no sensitive notes)
    return NextResponse.json({
      ticketNumber: ticket.ticketNumber,
      status: ticket.status,
      customerName: ticket.customer.name,
      tvBrand: ticket.tvBrand,
      tvModel: ticket.tvModel,
      tvSize: ticket.tvSize,
      issueCategory: ticket.issueCategory,
      visitDate: ticket.visitDate,
      visitSlot: ticket.visitSlot,
      updatedAt: ticket.updatedAt,
      statusUpdates: ticket.statusUpdates || []
    });
  } catch (error) {
    console.error("Public tracking error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
