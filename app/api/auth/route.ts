import { NextRequest, NextResponse } from 'next/server';
import { checkPassword, generateToken, getMockUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    if (!password) {
      return NextResponse.json(
        { success: false, message: 'Password is required' },
        { status: 400 }
      );
    }

    const isValid = await checkPassword(password);

    if (!isValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid password' },
        { status: 401 }
      );
    }

    const user = getMockUser();
    const token = generateToken({ 
      userId: user.id,
      email: user.email,
      role: user.role,
      timestamp: Date.now() 
    });

    return NextResponse.json({ 
      success: true, 
      token,
      user,
      message: 'Authentication successful' 
    });

  } catch (error) {
    console.error('Authentication error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

