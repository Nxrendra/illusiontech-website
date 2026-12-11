import { NextResponse } from 'next/server';
import { connectToDB } from '@/lib/mongoose';
import { verifyAdminSession } from '@/lib/auth-utils';

// Force this route to be dynamic to prevent static analysis issues during build.
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await verifyAdminSession();
    await connectToDB();
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database connection successful',
      env: {
        mongodb: !!process.env.MONGODB_URI,
        google: !!process.env.GOOGLE_API_KEY,
        recaptcha: !!process.env.RECAPTCHA_SECRET_KEY
      }
    });
  } catch (error) {
    console.error('Database connection error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error',
      env: {
        mongodb: !!process.env.MONGODB_URI,
        google: !!process.env.GOOGLE_API_KEY,
        recaptcha: !!process.env.RECAPTCHA_SECRET_KEY
      }
    }, { status: 500 });
  }
}
