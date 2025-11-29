import { NextRequest, NextResponse } from 'next/server';
import { createTicket, getAllTickets, getStatistics } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, userName, complaint, priority } = body;

    if (!userId || !complaint) {
      return NextResponse.json(
        { error: 'userId and complaint are required' },
        { status: 400 }
      );
    }

    // Create ticket using database
    const ticket = createTicket({
      userId,
      userName,
      complaint,
      priority: priority || 'medium'
    });

    console.log('📋 New ticket created:', ticket);

    return NextResponse.json({
      success: true,
      ticketId: ticket.ticketId,
      userId: ticket.userId,
      complaint: ticket.complaint,
      status: ticket.status,
      priority: ticket.priority,
      createdAt: ticket.createdAt,
      message: 'Keluhan berhasil disimpan'
    });

  } catch (error) {
    console.error('Error in store:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Get all tickets (for debugging)
export async function GET() {
  try {
    const tickets = getAllTickets();
    const stats = getStatistics();

    return NextResponse.json({
      success: true,
      total: tickets.length,
      statistics: stats,
      tickets: tickets.slice(-20) // Return last 20 tickets
    });
  } catch (error) {
    console.error('Error getting tickets:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
