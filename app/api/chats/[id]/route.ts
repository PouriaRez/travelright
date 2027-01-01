import { NextRequest, NextResponse } from 'next/server';
import { LOGIN_REQUIRED_CODE } from '@/lib/chat-auth';
import {
  deleteChatForUser,
  getChatForUser,
  renameChatForUser,
} from '@/lib/chats';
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

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const userId = await getSessionUserId();
  if (!userId) return loginRequired();

  const { id } = await params;

  try {
    const chat = await getChatForUser(userId, id);
    if (!chat) {
      return NextResponse.json({ error: 'Chat not found.' }, { status: 404 });
    }
    return NextResponse.json({ chat });
  } catch (err) {
    console.error('Get chat error:', err);
    return NextResponse.json(
      { error: 'Something went wrong.' },
      { status: 500 },
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const userId = await getSessionUserId();
  if (!userId) return loginRequired();

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const name = typeof body?.name === 'string' ? body.name.trim() : '';

  if (!name) {
    return NextResponse.json({ error: 'Chat name is required.' }, { status: 400 });
  }

  try {
    const chat = await renameChatForUser(userId, id, name);
    if (!chat) {
      return NextResponse.json({ error: 'Chat not found.' }, { status: 404 });
    }
    return NextResponse.json({ chat });
  } catch (err) {
    console.error('Rename chat error:', err);
    return NextResponse.json(
      { error: 'Something went wrong.' },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const userId = await getSessionUserId();
  if (!userId) return loginRequired();

  const { id } = await params;

  try {
    const deleted = await deleteChatForUser(userId, id);
    if (!deleted) {
      return NextResponse.json({ error: 'Chat not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Delete chat error:', err);
    return NextResponse.json(
      { error: 'Something went wrong.' },
      { status: 500 },
    );
  }
}
