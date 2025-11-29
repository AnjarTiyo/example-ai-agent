import { NextRequest, NextResponse } from 'next/server';
import { getTicketById, getTicketsByUserId } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ticketId, userId } = body;

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Search by ticketId (priority)
    if (ticketId) {
      const ticket = getTicketById(ticketId);

      if (!ticket) {
        return NextResponse.json({
          found: false,
          message: `Ticket dengan ID ${ticketId} tidak ditemukan`
        });
      }

      return NextResponse.json({
        found: true,
        ticket: {
          ticketId: ticket.ticketId,
          userId: ticket.userId,
          userName: ticket.userName,
          complaint: ticket.complaint,
          status: ticket.status,
          priority: ticket.priority,
          createdAt: ticket.createdAt,
          updatedAt: ticket.updatedAt,
          resolvedAt: ticket.resolvedAt,
          notes: ticket.notes
        },
        message: 'Ticket ditemukan'
      });
    }

    // Search by userId
    if (userId) {
      const tickets = getTicketsByUserId(userId);

      if (tickets.length === 0) {
        return NextResponse.json({
          found: false,
          message: `Tidak ada ticket untuk user ${userId}`
        });
      }

      return NextResponse.json({
        found: true,
        total: tickets.length,
        tickets: tickets.map(t => ({
          ticketId: t.ticketId,
          complaint: t.complaint,
          status: t.status,
          priority: t.priority,
          createdAt: t.createdAt,
          updatedAt: t.updatedAt
        })),
        message: `Ditemukan ${tickets.length} ticket untuk user ${userId}`
      });
    }

    return NextResponse.json(
      { error: 'ticketId atau userId harus disediakan' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Error checking ticket status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET endpoint for quick lookup via query params
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const ticketId = searchParams.get('ticketId');
    const userId = searchParams.get('userId');

    if (ticketId) {
      const ticket = getTicketById(ticketId);
      
      if (!ticket) {
        return NextResponse.json({
          found: false,
          message: `Ticket ${ticketId} tidak ditemukan`
        });
      }

      return NextResponse.json({
        found: true,
        ticket
      });
    }

    if (userId) {
      const tickets = getTicketsByUserId(userId);
      
      return NextResponse.json({
        found: tickets.length > 0,
        total: tickets.length,
        tickets
      });
    }

    return NextResponse.json(
      { error: 'Provide ticketId or userId as query parameter' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Error in GET ticket-status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
