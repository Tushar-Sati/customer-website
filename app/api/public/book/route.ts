import { NextResponse } from 'next/server';
import { z } from 'zod';
import { bookingFormSchema } from '@/lib/validations';
import { dbClient } from '@/lib/db/client';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Parse date if provided as a string
    if (body.preferredDate && typeof body.preferredDate === 'string') {
      body.preferredDate = new Date(body.preferredDate);
    }

    const validatedData = bookingFormSchema.parse(body);

    // Format the preferred date — fall back to null if not provided
    let formattedDate: string | null = null;
    if (validatedData.preferredDate) {
      formattedDate = validatedData.preferredDate.toISOString().split('T')[0];
    } else if (body.preferredDate && typeof body.preferredDate === 'string' && body.preferredDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
      // Accept raw YYYY-MM-DD strings directly (from the date picker)
      formattedDate = body.preferredDate;
    }
    
    const result = await dbClient.createBooking({
      ...validatedData,
      visitDate: formattedDate,
      visitSlot: validatedData.preferredSlot || body.preferredSlot || null,
      imageUrls: body.imageUrls
    });

    return NextResponse.json(
      { 
        success: true, 
        message: "Booking confirmed", 
        ticketNumber: result.ticketNumber 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking API error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
