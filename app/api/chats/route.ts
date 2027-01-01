import { NextResponse } from 'next/server';
import { LOGIN_REQUIRED_CODE } from '@/lib/chat-auth';
import { createChatForUser, ensureUserHasChat } from '@/lib/chats';
import { getSessionUserId } from '@/lib/session-user';

function loginRequired() {
  return NextResponse.json(
    {
      error: 'Sign in to start planning.',
      code: LOGIN_REQUIRED_CODE,
    },
    { status: 401 },
  );
}

export async function GET() {
  const userId = await getSessionUserId();
  if (!userId) return loginRequired();

  try {
    const chats = await ensureUserHasChat(userId);
    return NextResponse.json({
      chats,
      activeChatId: chats[0]?.id ?? null,
    });
  } catch (err) {
    console.error('List chats error:', err);
    return NextResponse.json(
      { error: 'Something went wrong.' },
      { status: 500 },
    );
  }
}

export async function POST() {
  const userId = await getSessionUserId();
  if (!userId) return loginRequired();

  try {
    const chat = await createChatForUser(userId);
    return NextResponse.json({ chat }, { status: 201 });
  } catch (err) {
    console.error('Create chat error:', err);
    return NextResponse.json(
      { error: 'Something went wrong.' },
      { status: 500 },
    );
  }
}
