import { NextResponse } from 'next/server';

export async function PATCH() {
  return NextResponse.json({ error: 'Inventory module has been removed' }, { status: 404 });
}

export async function DELETE() {
  return NextResponse.json({ error: 'Inventory module has been removed' }, { status: 404 });
}

