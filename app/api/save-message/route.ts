// /Users/macbookair/Documents/IllusionTech-Development/app/api/save-message/route.ts

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { connectToDB } from '@/lib/mongoose';
import Message from '@/lib/models/Message';
import { getPusherServer } from '@/lib/pusher';
import { checkChatRateLimit } from '@/lib/rate-limiter';

const saveMessageSchema = z.object({
  text: z.string().min(1).max(5000),
  sender: z.enum(['user', 'bot']),
  sessionId: z.string().min(1).max(128),
  timezone: z.string().max(100).optional(),
  socket_id: z.string().max(128).optional(),
});

export async function POST(request: Request) {
  try {
    if (!(await checkChatRateLimit(request))) {
      return NextResponse.json({ error: 'Too many requests.' }, { status: 429 });
    }

    const body = await request.json();
    const parsed = saveMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid message payload.' }, { status: 400 });
    }

    await connectToDB();

    const { text, sender, sessionId, timezone, socket_id } = parsed.data;

    const newMessage = await Message.create({
      sessionId,
      text,
      sender,
      timestamp: new Date(),
      timezone: timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
    });

    // Broadcast the final, saved message to all clients.
    // This ensures data consistency if a client's stream was interrupted.
    await getPusherServer().trigger(
      `chat-${sessionId}`,
      'new-message',
      { ...newMessage.toObject(), _id: newMessage._id.toString() },
      { socket_id }    );

    return NextResponse.json(newMessage);
  } catch (error) {
    // Check for MongoDB duplicate key error (code 11000)
    if (error instanceof Error && 'code' in error && (error as any).code === 11000) {
      // This is expected if the message was already saved, so we can safely ignore it.
      return NextResponse.json({ status: 'ok', message: 'Message already saved.' });
    }
    
    console.error('POST /api/save-message error:', error);
    return NextResponse.json({ error: 'Failed to save message' }, { status: 500 });
  }
}
