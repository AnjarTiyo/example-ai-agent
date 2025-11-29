// Database yang selalu membaca dari keluhan.json (NO in-memory cache)
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

export interface Ticket {
  ticketId: string;
  userId: string;
  userName?: string;
  complaint: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  notes?: string[];
}

// Path to JSON file
const DB_PATH = join(process.cwd(), 'keluhan.json');

// Read directly from JSON file (NO CACHE)
function readDB(): Ticket[] {
  try {
    if (existsSync(DB_PATH)) {
      const data = readFileSync(DB_PATH, 'utf-8');
      const tickets = JSON.parse(data);
      console.log(`📂 Read ${tickets?.length || 0} tickets from keluhan.json`);
      return tickets;
    } else {
      console.log('📂 keluhan.json not found, creating new file');
      writeDB([]);
      return [];
    }
  } catch (error) {
    console.error('❌ Error reading database:', error);
    return [];
  }
}

// Write directly to JSON file
function writeDB(tickets: Ticket[]): void {
  try {
    writeFileSync(DB_PATH, JSON.stringify(tickets, null, 2), 'utf-8');
    console.log('💾 Database saved to keluhan.json');
  } catch (error) {
    console.error('❌ Error saving database:', error);
  }
}

// CRUD Operations - Always read from file, NO CACHE

export function getAllTickets(): Ticket[] {
  return readDB();
}

export function getTicketById(ticketId: string): Ticket | undefined {
  const tickets = readDB();
  return tickets.find(t => t.ticketId === ticketId);
}

export function getTicketsByUserId(userId: string): Ticket[] {
  const tickets = readDB();
  return tickets.filter(t => t.userId === userId);
}

export function createTicket(data: {
  userId: string;
  userName?: string;
  complaint: string;
  priority?: 'low' | 'medium' | 'high';
}): Ticket {
  const tickets = readDB();
  
  const ticketId = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  
  const ticket: Ticket = {
    ticketId,
    userId: data.userId,
    userName: data.userName,
    complaint: data.complaint,
    status: 'open',
    priority: data.priority || 'medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    notes: []
  };

  tickets.push(ticket);
  writeDB(tickets);

  console.log('📋 New ticket created:', ticketId);
  return ticket;
}

export function updateTicket(
  ticketId: string, 
  updates: Partial<Omit<Ticket, 'ticketId' | 'createdAt'>>
): Ticket | null {
  const tickets = readDB();
  const index = tickets.findIndex(t => t.ticketId === ticketId);

  if (index === -1) {
    return null;
  }

  tickets[index] = {
    ...tickets[index],
    ...updates,
    updatedAt: new Date().toISOString(),
    ...(updates.status === 'resolved' && { resolvedAt: new Date().toISOString() })
  };

  writeDB(tickets);

  console.log('✏️ Ticket updated:', ticketId);
  return tickets[index];
}

export function deleteTicket(ticketId: string): boolean {
  const tickets = readDB();
  const index = tickets.findIndex(t => t.ticketId === ticketId);

  if (index === -1) {
    return false;
  }

  tickets.splice(index, 1);
  writeDB(tickets);

  console.log('🗑️ Ticket deleted:', ticketId);
  return true;
}

export function addNoteToTicket(ticketId: string, note: string): Ticket | null {
  const tickets = readDB();
  const index = tickets.findIndex(t => t.ticketId === ticketId);

  if (index === -1) {
    return null;
  }

  if (!tickets[index].notes) {
    tickets[index].notes = [];
  }

  tickets[index].notes!.push(`[${new Date().toISOString()}] ${note}`);
  tickets[index].updatedAt = new Date().toISOString();

  writeDB(tickets);

  return tickets[index];
}

// Statistics
export function getStatistics() {
  const tickets = readDB();
  
  return {
    total: tickets.length,
    byStatus: {
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'in-progress').length,
      resolved: tickets.filter(t => t.status === 'resolved').length,
      closed: tickets.filter(t => t.status === 'closed').length,
    },
    byPriority: {
      low: tickets.filter(t => t.priority === 'low').length,
      medium: tickets.filter(t => t.priority === 'medium').length,
      high: tickets.filter(t => t.priority === 'high').length,
    }
  };
}
