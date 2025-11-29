export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  createdAt: Date;
  updatedAt: Date;
  assignedTo?: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
  attachments?: string[];
}

export interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
}
