import { NextRequest, NextResponse } from 'next/server';

// Mock database of registered users with details
const REGISTERED_USERS = [
  { userId: 'user123', userName: 'Budi Santoso', email: 'budi@example.com' },
  { userId: 'user456', userName: 'Siti Nurhaliza', email: 'siti@example.com' },
  { userId: 'pelanggan001', userName: 'Ahmad Wijaya', email: 'ahmad@example.com' },
  { userId: 'customer789', userName: 'Rina Susanti', email: 'rina@example.com' },
  { userId: 'userId123', userName: 'Dedi Kusuma', email: 'dedi@example.com' },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check if user is registered
    const user = REGISTERED_USERS.find(u => u.userId === userId);
    const registered = !!user;

    return NextResponse.json({
      registered,
      userId,
      userName: user?.userName,
      userEmail: user?.email,
      message: registered 
        ? `User ${user?.userName} terdaftar di sistem` 
        : 'User tidak terdaftar'
    });

  } catch (error) {
    console.error('Error in check-registered:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
